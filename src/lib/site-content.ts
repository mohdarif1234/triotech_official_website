import { AppWindow, ShoppingBag, PanelsTopLeft, Workflow, Wrench, CloudUpload } from "lucide-react";

export const services = [
  {
    slug: "business-websites",
    title: "Business websites",
    description:
      "A stronger first impression. A website built around your brand and your business goals.",
    icon: PanelsTopLeft,
    label: "DESIGN & DEVELOPMENT",
  },
  {
    slug: "e-commerce",
    title: "E-commerce",
    description:
      "Turn browsing into buying with a thoughtful, seamless online shopping experience.",
    icon: ShoppingBag,
    label: "ONLINE STORES",
  },
  {
    slug: "web-applications",
    title: "Web applications",
    description:
      "Bring your ideas to life with purpose-built tools that solve real business problems.",
    icon: AppWindow,
    label: "CUSTOM SOFTWARE",
  },
  {
    slug: "automation",
    title: "Automation & integrations",
    description:
      "Connect your tools and simplify repetitive work so your team can focus on what matters.",
    icon: Workflow,
    label: "SMARTER WORKFLOWS",
  },
  {
    slug: "maintenance",
    title: "Maintenance & support",
    description: "Keep your digital products running smoothly with ongoing care and improvements.",
    icon: Wrench,
    label: "ONGOING CARE",
  },
  {
    slug: "deployment",
    title: "Deployment",
    description: "Move from development to a considered launch, with hosting and handover in mind.",
    icon: CloudUpload,
    label: "READY TO LAUNCH",
  },
];

export const founders = ["Faizan Hussain", "Mohd Arif", "Mohd Hubaib Siddiqui"];
export const workflow = ["Discover", "Plan", "Build", "Test", "Launch", "Support"];
