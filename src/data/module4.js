export const module4Data = {
  title: "Module 4: Progressive Delivery (Canary)",
  layout: { 'app-controller':[0,0], 'k8s-api':[1,0], 'rollout-controller':[1,1], ingress:[2,1], prometheus:[2,2] },
  steps: [
    {
      id: 1,
      time: "T+0.00s",
      from: "App Controller",
      to: "K8s API",
      title: "Send version 2",
      lesson: "ArgoCD tells Kubernetes there is a new version.",
      activeNodes: ["app-controller", "k8s-api"],
      activeEdge: "controller-k8s",
      inspector: { type: "yaml", title: "rollout.yaml", code: `kind: Rollout\nspec:\n  strategy:\n    canary:\n      steps:\n        - setWeight: 20\n        - pause: {}\n  template:\n    spec:\n      containers:\n        - image: web-app:v2.0` }
    },
    {
      id: 2,
      time: "T+0.30s",
      from: "K8s API",
      to: "Rollout Controller",
      title: "Rollout helper notices",
      lesson: "The Rollout Controller sees it and takes charge of releasing it.",
      activeNodes: ["k8s-api", "rollout-controller"],
      activeEdge: "k8s-rollout",
      inspector: { type: "json", title: "Watch Event", code: `{\n  "type": "MODIFIED",\n  "object": {\n    "kind": "Rollout",\n    "name": "web-app"\n  }\n}` }
    },
    {
      id: 3,
      time: "T+0.60s",
      from: "Rollout Controller",
      to: "Ingress",
      title: "Try it on a few",
      lesson: "Only 20 of every 100 visitors get version 2.",
      activeNodes: ["rollout-controller", "ingress"],
      activeEdge: "rollout-ingress",
      inspector: { type: "json", title: "Traffic Split", code: `{\n  "v1.0 (stable)": "80%",\n  "v2.0 (canary)": "20%"\n}` }
    },
    {
      id: 4,
      time: "T+0.90s",
      from: "Ingress",
      to: "Prometheus",
      title: "Watch for errors",
      lesson: "Prometheus counts how often version 2 fails.",
      activeNodes: ["ingress", "prometheus"],
      activeEdge: "ingress-prometheus",
      inspector: { type: "bash", title: "Prometheus Query", code: `sum(rate(http_requests_total{version="v2.0",status="500"}))\n=> 0.01` }
    },
    {
      id: 5,
      time: "T+1.20s",
      from: "Prometheus",
      to: "Rollout Controller",
      title: "Good news",
      lesson: "The error count is low enough to continue.",
      activeNodes: ["prometheus", "rollout-controller"],
      activeEdge: "prometheus-rollout",
      inspector: { type: "json", title: "Analysis Result", code: `{\n  "phase": "Successful",\n  "metric": "error-rate",\n  "value": 0.01,\n  "threshold": 0.05\n}` }
    },
    {
      id: 6,
      time: "T+1.50s",
      from: "Rollout Controller",
      to: "Ingress",
      title: "Release to everyone",
      lesson: "All visitors now get version 2, and version 1 is shut down.",
      activeNodes: ["rollout-controller", "ingress"],
      activeEdge: "rollout-ingress",
      inspector: { type: "json", title: "Traffic Split", code: `{\n  "v1.0 (stable)": "0% (terminated)",\n  "v2.0 (canary)": "100% (promoted)"\n}` }
    }
  ],
  exam: [
    {
      question: "In this flow, what component decides how much traffic goes to each version?",
      options: ["Prometheus", "The Ingress", "GitHub"],
      correct: 1
    },
    {
      question: "Why does the controller wait for Prometheus before promoting to 100%?",
      options: ["To make the deploy faster", "To verify the canary is healthy before committing", "To save money on pods"],
      correct: 1
    },
    {
      question: "How many single hops does the full canary loop take (App Controller → back to Ingress)?",
      options: ["4", "6", "10"],
      correct: 1
    }
  ]
};