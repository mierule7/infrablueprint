export const module1Data = {
  title: "Module 1: The Core Reconciliation Loop",
  layout: { laptop:[0,0], github:[1,0], 'repo-server':[2,0], 'app-controller':[2,1], 'k8s-api':[1,1], worker:[0,1] },
  steps: [
    {
      id: 1,
      time: "T+0.00s",
      title: "You save a change",
      lesson: "You write down what you want and save it to Git. Git is the master copy.",
      activeNodes: ["laptop", "github"],
      activeEdge: "laptop-github",
      inspector: { type: "yaml", title: "deployment.yaml", code: `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: payment-service\nspec:\n  replicas: 3 # Changed from 2` }
    },
    {
      id: 2,
      time: "T+0.15s",
      title: "Git rings the doorbell",
      lesson: "GitHub sends ArgoCD a message (a webhook) so it doesn't have to wait and check.",
      activeNodes: ["github", "repo-server"],
      activeEdge: "github-repo",
      inspector: { type: "json", title: "Webhook Payload", code: `{\n  "ref": "refs/heads/main",\n  "head_commit": { "id": "8f3a1b" }\n}` }
    },
    {
      id: 3,
      time: "T+0.80s",
      title: "Spot the difference",
      lesson: "ArgoCD compares what Git says with what is actually running.",
      activeNodes: ["app-controller"],
      activeEdge: "repo-controller",
      inspector: { type: "bash", title: "State Diff", code: `- Live:    replicas: 2\n+ Desired: replicas: 3` }
    },
    {
      id: 4,
      time: "T+1.10s",
      title: "Fix the difference",
      lesson: "ArgoCD asks Kubernetes to make the running app match Git.",
      activeNodes: ["app-controller", "k8s-api"],
      activeEdge: "controller-k8s",
      inspector: { type: "bash", title: "K8s API Request", code: `PATCH /apis/apps/v1/deployments/payment-service\nAuthorization: Bearer eyJhbGc...` }
    },
    {
      id: 5,
      time: "T+2.50s",
      title: "Check it worked",
      lesson: "Kubernetes starts the new copy of your app. ArgoCD marks it Healthy.",
      activeNodes: ["k8s-api", "worker"],
      activeEdge: "k8s-worker",
      inspector: { type: "yaml", title: "ArgoCD Status", code: `status:\n  sync: Synced\n  health: Healthy` }
    }
  ],
  exam: [
    {
      question: "In GitOps, what is considered the 'Single Source of Truth'?",
      options: ["The Kubernetes Cluster", "The Git Repository", "The ArgoCD Dashboard"],
      correct: 1
    },
    {
      question: "How does ArgoCD know immediately that a change was made in Git?",
      options: ["It checks every 10 seconds", "A Webhook sends a payload", "The developer emails the admin"],
      correct: 1
    },
    {
      question: "If a rogue admin manually changes replicas to 5 in the cluster, what will ArgoCD do?",
      options: ["Leave it alone", "Delete the cluster", "Revert it back to match Git"],
      correct: 2
    }
  ]
};