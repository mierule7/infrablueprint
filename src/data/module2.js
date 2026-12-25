export const module2Data = {
  title: "Module 2: The App of Apps Pattern",
  visibleNodes: ["laptop", "github", "repo-server", "app-controller", "k8s-api"], // <--- Add this line!
  steps: [
    {
      id: 1,
      time: "T+0.00s",
      title: "Add one parent app",
      lesson: "Instead of setting up 50 apps by hand, you set up one parent app.",
      activeNodes: ["laptop", "github"],
      activeEdge: "laptop-github",
      inspector: { 
        type: "yaml", 
        title: "root-app.yaml", 
        code: `apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: root-app\nspec:\n  source:\n    path: /apps` 
      }
    },
    {
      id: 2,
      time: "T+0.50s",
      title: "Read the list",
      lesson: "The parent app looks in a Git folder for the list of child apps.",
      activeNodes: ["github", "repo-server"],
      activeEdge: "github-repo",
      inspector: { 
        type: "json", 
        title: "Directory Scan", 
        code: `Scanning /apps...\nFound: frontend-app.yaml\nFound: backend-app.yaml\nFound: db-app.yaml` 
      }
    },
    {
      id: 3,
      time: "T+1.00s",
      title: "Children appear",
      lesson: "ArgoCD creates every app on the list for you.",
      activeNodes: ["app-controller", "k8s-api"],     // <--- New: Lights up K8s API
      activeEdge: "controller-k8s",                   // <--- New: Highlights the line to K8s                 // <--- Old
      inspector: { 
        type: "yaml", 
        title: "Generated Apps", 
        code: `status:\n  resources:\n    - kind: Application\n      name: frontend-app\n    - kind: Application\n      name: backend-app` 
      }
    }
  ],
  exam: [
    {
      question: "Why use the 'App of Apps' pattern?",
      options: ["It makes Git run faster", "It manages multiple apps from a single root configuration", "It deletes unused namespaces"],
      correct: 1
    }
  ]
};