import { 
  Cloud, Server, Layout, Database, Terminal, GitBranch, Shield, 
  Settings, User, Phone, Mail, Linkedin, Github, ExternalLink,
  Award, Briefcase, FileCode, CheckCircle, BarChart, Target, Code, Activity
} from 'lucide-react';

export const personalInfo = {
  name: "Aakash B",
  role: "DevOps Engineer | AI Software engineer",
  bio: "Building automated CI/CD pipelines, managing cloud infrastructure, and developing AI-driven SaaS solutions.",
  about: "Results-oriented professional with a strong foundation in DevOps engineering and AI development. Proven ability to build automated CI/CD pipelines, manage cloud infrastructure, and develop innovative AI-driven SaaS solutions. Adept at leveraging LLMs and modern AI tools to streamline workflows and deliver scalable, user-centric applications.",
  email: "aakashbaskar9@gmail.com",
  phone: "6379402672",
  linkedin: "https://linkedin.com/in/aakash-b",
  github: "https://github.com/aakash-rio",
  stats: [
    { label: "Experience", value: "1+ Yrs" },
    { label: "Technologies", value: "15+" },
    { label: "Projects", value: "5+" },
    { label: "Certifications", value: "2" }
  ],
  techStack: [
    "AWS", "Terraform", "Jenkins", "Docker", "Kubernetes", "LLMs", "Ansible", "Linux", "Python"
  ]
};

export const skills = {
  cloud: ["AWS (EC2, S3, IAM, Lambda, API Gateway)", "Terraform", "Ansible"],
  devops: ["Jenkins", "Docker", "Kubernetes (K8S)", "Git & GitHub"],
  development: ["LLMs", "AI Tools", "SaaS Development", "HTML", "Bash", "Shell"],
  monitoring: ["Prometheus", "Grafana", "Linux", "Windows"]
};

export const experience = [
  {
    year: "March 2026 – May 2026",
    role: "AI Software Engineer",
    company: "Saleyst Digitech Solution",
    tasks: [
      "Architected and deployed full-stack SaaS projects integrated with Large Language Models (LLMs).",
      "Developed a specialized coaching website, utilizing AI-driven tools to optimize content delivery.",
      "Implemented AI workflows to solve complex functional requirements, reducing development time."
    ]
  },
  {
    year: "June 2025 – March 2026",
    role: "DevOps Engineering Intern",
    company: "Soft Logic Systems",
    tasks: [
      "Designed and implemented fully automated CI/CD workflows on AWS leveraging CodePipeline and CodeDeploy.",
      "Provisioned scalable infrastructure using Terraform modules (EC2, VPC, IAM, S3).",
      "Integrated Jenkins for GitOps-driven deployment pipelines.",
      "Architected serverless integration using API Gateway, AWS Lambda, and DynamoDB."
    ]
  }
];

export const projects = [
  {
    title: "Infra-Deployment Pipeline",
    category: "DevOps",
    features: ["Jenkins Multi-Branch Pipelines", "GitHub Webhooks Triggered", "Terraform Infrastructure"],
    icon: Server
  },
  {
    title: "CI/CD Automation",
    category: "Automation",
    features: ["CloudWatch event triggers", "Automated deployments", "SNS-based notifications"],
    icon: GitBranch
  },
  {
    title: "Serverless API Integration",
    category: "Cloud",
    features: ["API Gateway & Lambda", "DynamoDB Storage", "Robust backend workflow"],
    icon: Cloud
  }
];

export const certifications = [
  "Certified in AWS/DevOps - SLA Institute, Chennai",
  "Certified in Excel and Spreadsheet Management",
  "BCA - Dr. MGR Educational and Research Institute (Nov 2024)"
];

export const services = [
  { title: "Cloud Infrastructure", icon: Cloud, description: "Provisioning and managing scalable AWS environments using Terraform and Infrastructure as Code." },
  { title: "CI/CD Automation", icon: GitBranch, description: "Designing robust automated deployment pipelines with Jenkins, CodePipeline, and Docker." },
  { title: "AI Integration", icon: Code, description: "Developing AI-driven features and integrating Large Language Models (LLMs) into applications." },
  { title: "Monitoring & Reliability", icon: Activity, description: "Setting up Prometheus and Grafana for system health, alerts, and performance tracking." }
];

export const testimonials = [
  { text: "Aakash transformed our deployment process. What used to take hours now happens reliably in minutes.", author: "Project Lead", role: "Soft Logic Systems" },
  { text: "Incredible work on the AI integration. The coaching platform feels significantly more intuitive and automated.", author: "Client", role: "Freelance Project" },
  { text: "Strong grasp of AWS and Infrastructure as Code. His Terraform modules are clean, modular, and highly reusable.", author: "Senior DevOps Engineer", role: "Mentor" }
];
