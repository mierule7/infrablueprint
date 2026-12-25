export const module5Data = {
  title: "Module 5: Template Rendering (Helm/Kustomize)",
  layout: { laptop:[0,0], github:[1,0], 'repo-server':[2,0], 'app-controller':[2,1], 'k8s-api':[1,1], worker:[0,1] },
  steps: [
    {
      id: 1,
      time: "T+0.00s",
      from: "Developer",
      to: "GitHub",
      title: "Save your settings",
      lesson: "You save a short settings file, for example: run 3 copies.",
      activeNodes: ["laptop", "github"],
      activeEdge: "laptop-github",
      inspector: { 
        type: "yaml", 
        title: "values.yaml", 
        code: `replicaCount: 3\nimage:\n  repository: nginx\n  tag: "1.21"` 
      }
    },
    {
      id: 2,
      time: "T+0.30s",
      from: "GitHub",
      to: "Repo Server",
      title: "Fill in the blanks",
      lesson: "The Repo Server puts your settings into a template.",
      activeNodes: ["github", "repo-server"],
      activeEdge: "github-repo",
      inspector: { 
        type: "bash", 
        title: "Repo Server Command", 
        code: `$ helm template my-app ./chart -f values.yaml\n> Generating deployment.yaml...` 
      }
    },
    {
      id: 3,
      time: "T+0.60s",
      from: "Repo Server",
      to: "App Controller",
      title: "Hand back the result",
      lesson: "The finished Kubernetes file goes to the App Controller.",
      activeNodes: ["repo-server", "app-controller"],
      activeEdge: "repo-controller",
      inspector: { 
        type: "yaml", 
        title: "Rendered deployment.yaml", 
        code: `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: my-app\nspec:\n  replicas: 3\n  template:\n    spec:\n      containers:\n        - image: nginx:1.21` 
      }
    },
    {
      id: 4,
      time: "T+0.90s",
      from: "App Controller",
      to: "K8s API",
      title: "Apply it",
      lesson: "The App Controller sends the finished file to Kubernetes.",
      activeNodes: ["app-controller", "k8s-api"],
      activeEdge: "controller-k8s",
      inspector: { 
        type: "bash", 
        title: "Kubectl Apply", 
        code: `kubectl apply -f deployment.yaml\ndeployment.apps/my-app configured` 
      }
    },
    {
      id: 5,
      time: "T+1.20s",
      from: "K8s API",
      to: "Worker Node",
      title: "Start 3 copies",
      lesson: "A worker machine runs 3 copies of your app.",
      activeNodes: ["k8s-api", "worker"],
      activeEdge: "k8s-worker",
      inspector: { 
        type: "yaml", 
        title: "Pod Status", 
        code: `NAME                     READY   STATUS\nmy-app-7d9f8b6c5-x9z2k   1/1     Running\nmy-app-7d9f8b6c5-q8w3m   1/1     Running\nmy-app-7d9f8b6c5-p7v4n   1/1     Running` 
      }
    }
  ],
  exam: [
    {
      question: "Which component is responsible for running 'helm template' or 'kustomize build'?",
      options: ["The Application Controller", "The Repo Server", "The Worker Node"],
      correct: 1
    },
    {
      question: "Why does ArgoCD apply raw YAML instead of Helm charts directly to the cluster?",
      options: ["It's faster", "It keeps the cluster clean of third-party binaries like Helm", "Helm charts are too large"],
      correct: 1
    },
    {
      question: "If you change a value in Git, which component detects the change first?",
      options: ["The Repo Server", "The Application Controller", "The Worker Node"],
      correct: 1
    }
  ]
};