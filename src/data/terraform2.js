const ENDS = {
  'ci-terraform': ['ci-runner', 'terraform'],
  'terraform-state': ['terraform', 'terraform-state'],
  'laptop-terraform': ['laptop', 'terraform'],
  'laptop-aws': ['laptop', 'aws'],
  'terraform-aws': ['terraform', 'aws'],
};
const step = (id, title, lesson, activeEdge, type, file, code) => ({
  id, title, lesson, activeEdge,
  activeNodes: ENDS[activeEdge],
  inspector: { type, title: file, code },
});

export const terraform2Data = {
  title: "Module 2: State, Locking and Drift",
  layout: { 'ci-runner': [1, 0], laptop: [0, 1], terraform: [1, 1], 'terraform-state': [2, 1], aws: [1, 2] },
  steps: [
    step(1, "The robot starts a change", "The automatic job (CI) asks Terraform to make a change.", "ci-terraform", "bash", "CI job", "terraform apply -auto-approve"),
    step(2, "Lock the memory", "Terraform locks the state file, like an \"occupied\" sign on a toilet door.", "terraform-state", "hcl", "backend.tf", 'terraform {\n  backend "s3" {\n    bucket       = "my-tf-state"\n    key          = "prod/terraform.tfstate"\n    region       = "ap-southeast-1"\n    use_lockfile = true\n  }\n}'),
    step(3, "A teammate has to wait", "Your teammate tries to make a change at the same time. Terraform says no, so you can't overwrite each other.", "laptop-terraform", "bash", "Teammate's screen", "$ terraform apply\nError: Error acquiring the state lock"),
    step(4, "Someone changes it by hand", "Later, someone makes the server bigger by clicking in the AWS website. Your files don't know. This gap is called drift.", "laptop-aws", "json", "What AWS has now", '{\n  "InstanceType": "t3.large"\n}'),
    step(5, "Terraform notices", "Next preview, Terraform checks AWS, spots the difference and offers to change it back.", "terraform-aws", "bash", "terraform plan", '~ resource "aws_instance" "web" {\n    ~ instance_type = "t3.large" -> "t3.micro"\n  }\n\nPlan: 0 to add, 1 to change, 0 to destroy.'),
  ],
  exam: [
    { question: "Why does Terraform lock the state file?", options: ["So two people can't change it at once", "So nobody can ever read it", "So AWS runs faster"], correct: 0 },
    { question: "What is drift?", options: ["A slow network", "The real setup no longer matches your files", "A deleted Git branch"], correct: 1 },
    { question: "You want to keep the bigger server. What do you do?", options: ["Run apply and hope", "Delete the state file", "Update your Terraform file to say the bigger size"], correct: 2 },
  ],
};
