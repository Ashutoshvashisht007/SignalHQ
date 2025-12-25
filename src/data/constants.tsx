import { TrendingUp, FileText, Bell, Copy } from 'lucide-react';

export const cards = [
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Always Current on Tax Rules",
    description: "Delivers the latest updates across SALT and Federal taxes directly in your workflow.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Turn Raw Data into Insight",
    description: "Uses AI to locate, organize, and surface client insights hidden in client documents.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: <Bell className="w-8 h-8" />,
    title: "Surface Savings & Risks",
    description: "Analyze your client data to unlock opportunities and spot risks proactively.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: <Copy className="w-8 h-8" />,
    title: "Complex Advisory Ready",
    description: "Automates nexus studies, maps P&L, and handles K-1s for complex pass-through entities with accuracy.",
    color: "from-green-500 to-emerald-500"
  }
];

export const taxQuestions = [
  "Review queue is jammed again",
  "W-2s and 1099s everywhere - help!",
  "K-1s are slowing everything down",
  "What's the nexus rule in California?",
  "We're double-entering the same data!"
];

export const useCases = [
  {
    title: "Always Current on Tax Rules",
    description: "Delivers the latest updates across SALT and Federal taxes directly in your workflow.",
    icon: <TrendingUp className="w-6 h-6" />
  },
  {
    title: "Turn Raw Data into Insight",
    description: "Uses AI to locate, organize, and surface client insights hidden in client documents.",
    icon: <FileText className="w-6 h-6" />
  },
  {
    title: "Surface Savings & Risks",
    description: "Analyze your client data to unlock opportunities and spot risks proactively.",
    icon: <Bell className="w-6 h-6" />
  },
  {
    title: "Complex Advisory Ready",
    description: "Automates nexus studies, maps P&L, and handles K-1s for complex pass-through entities with accuracy.",
    icon: <Copy className="w-6 h-6" />
  }
];
