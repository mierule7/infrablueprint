export const module3Data = {
  title: "Module 3: DevSecOps - Secure Secret Management",
  layout: { laptop:[0,0], github:[1,0], 'repo-server':[2,0], 'app-controller':[2,1], 'k8s-api':[1,1], eso:[1,2], vault:[2,2], pod:[0,2] },
  steps: [
    {
      id: 1,
      time: "T+0.00s",
      title: "Save a note, not the password",
      lesson: "You save a note to Git saying where the password lives. The password itself is not in it.",
      activeNodes: ["laptop", "github"],
      activeEdge: "laptop-github",
      inspector: { 
        type: "yaml", 
        title: "external-secret.yaml", 
        code: `apiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nmetadata:\n  name: db-secret\nspec:\n  secretStoreRef:\n    name: vault-backend\n  target:\n    name: k8s-db-secret\n  data:\n    - secretKey: password\n      remoteRef:\n        key: secret/data/db\n        property: password` 
      }
    },
    {
      id: 2,
      time: "T+0.50s",
      title: "Deliver the note",
      lesson: "ArgoCD copies that note into Kubernetes.",
      activeNodes: ["repo-server", "app-controller", "k8s-api"],
      activeEdge: "controller-k8s",
      inspector: { 
        type: "yaml", 
        title: "K8s API Response", 
        code: `externalsecret.external-secrets.io/db-secret created` 
      }
    },
    {
      id: 3,
      time: "T+1.20s",
      title: "Fetch from the safe",
      lesson: "A helper called ESO reads the note and gets the password from Vault, a digital safe.",
      activeNodes: ["k8s-api", "eso", "vault"],
      activeEdge: "eso-vault",
      inspector: { 
        type: "json", 
        title: "Vault API Response", 
        code: `{\n  "data": {\n    "password": "**** (Masked) ****"\n  }\n}` 
      }
    },
    {
      id: 4,
      time: "T+1.50s",
      title: "Store it in the cluster",
      lesson: "ESO puts the password in a Kubernetes Secret. It never goes into Git.",
      activeNodes: ["eso", "k8s-api"],
      activeEdge: "k8s-eso",
      inspector: { 
        type: "yaml", 
        title: "Generated K8s Secret", 
        code: `apiVersion: v1\nkind: Secret\nmetadata:\n  name: k8s-db-secret\ntype: Opaque\ndata:\n  password: c3VwZXJzZWNyZXRwYXNzd29yZA==` 
      }
    },
    {
      id: 5,
      time: "T+2.00s",
      title: "App uses it",
      lesson: "Your app starts and reads the password from the Secret.",
      activeNodes: ["eso", "pod"],
      activeEdge: "eso-pod",
      inspector: { 
        type: "yaml", 
        title: "Pod Environment", 
        code: `env:\n  - name: DB_PASSWORD\n    valueFrom:\n      secretKeyRef:\n        name: k8s-db-secret\n        key: password` 
      }
    }
  ],
  exam: [
    {
      question: "Where is the actual database password stored in this workflow?",
      options: ["In the Git repository", "In the ExternalSecret YAML", "In the Vault"],
      correct: 2
    },
    {
      question: "What component is responsible for fetching the secret from Vault?",
      options: ["ArgoCD", "External Secrets Operator (ESO)", "The Pod itself"],
      correct: 1
    }
  ]
};