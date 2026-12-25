export const terraform1Data = {
  title: "Module 1: The Terraform Apply Lifecycle",
  layout: { laptop:[0,0], github:[1,0], 'ci-runner':[2,0], terraform:[2,1], aws:[1,1], 'terraform-state':[2,2] },
  steps: [
    {
      id: 1,
      time: "T+0.00s",
      from: "Developer",
      to: "GitHub",
      title: "Describe the server",
      lesson: "You write a file saying which server you want.",
      activeNodes: ["laptop", "github"],
      activeEdge: "laptop-github",
      inspector: { 
        type: "hcl", 
        title: "main.tf", 
        code: `resource "aws_instance" "web" {\n  ami           = "ami-0c55b159cbfafe1f0"\n  instance_type = "t2.micro"\n}` 
      }
    },
    {
      id: 2,
      time: "T+0.30s",
      from: "GitHub",
      to: "CI Runner",
      title: "Robot picks it up",
      lesson: "Saving the file starts an automatic job (CI).",
      activeNodes: ["github", "ci-runner"],
      activeEdge: "github-ci",
      inspector: { 
        type: "yaml", 
        title: "workflow.yml", 
        code: `on:\n  push:\n    branches: [main]\njobs:\n  terraform:\n    runs-on: ubuntu-latest` 
      }
    },
    {
      id: 3,
      time: "T+1.00s",
      from: "CI Runner",
      to: "Terraform",
      title: "Preview first",
      lesson: "Terraform shows what it would change. Nothing has changed yet.",
      activeNodes: ["ci-runner", "terraform"],
      activeEdge: "ci-terraform",
      inspector: { 
        type: "bash", 
        title: "Terraform Plan", 
        code: `Terraform will perform the following actions:\n\n  # aws_instance.web will be created\n  + resource "aws_instance" "web" {\n      + ami           = "ami-0c55b159cbfafe1f0"\n      + instance_type = "t2.micro"\n    }` 
      }
    },
    {
      id: 4,
      time: "T+2.00s",
      from: "Terraform",
      to: "AWS Cloud",
      title: "Build it",
      lesson: "Once approved, Terraform asks AWS to create the server.",
      activeNodes: ["terraform", "aws"],
      activeEdge: "terraform-aws",
      inspector: { 
        type: "bash", 
        title: "AWS API Call", 
        code: `aws ec2 run-instances \\\n  --image-id ami-0c55b159cbfafe1f0 \\\n  --instance-type t2.micro` 
      }
    },
    {
      id: 5,
      time: "T+2.50s",
      from: "Terraform",
      to: "State File",
      title: "Remember it",
      lesson: "Terraform records what it built in a state file, its memory.",
      activeNodes: ["terraform", "terraform-state"],
      activeEdge: "terraform-state",
      inspector: { 
        type: "json", 
        title: "terraform.tfstate", 
        code: `{\n  "version": 4,\n  "resources": [\n    {\n      "type": "aws_instance",\n      "name": "web",\n      "instances": [{ "attributes": { "id": "i-0123456789abcdef0" } }]\n    }\n  ]\n}` 
      }
    }
  ],
  exam: [
    {
      question: "What is the purpose of the 'Terraform Plan' step?",
      options: ["To immediately create resources", "To calculate the diff between code and state before applying", "To delete old resources"],
      correct: 1
    },
    {
      question: "Why is the State File important?",
      options: ["It stores the AWS credentials", "It maps real-world resources to your configuration", "It compiles the HCL code"],
      correct: 1
    },
    {
      question: "Which component actually makes the API call to AWS?",
      options: ["GitHub Actions", "The Terraform CLI", "The State File"],
      correct: 1
    }
  ]
};