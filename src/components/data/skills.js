import {
  Code2,
  Database,
  GitBranch,
  Cloud,
  ChartBar,
  
} from "lucide-react";

export const skills = [
  { name: ".NET Core API", icon: <Code2 size={48} className="skill-icon" /> },
  { name: ".NET Core MVC", icon: <Code2 size={48} className="skill-icon" /> },
  { name: "React", icon: <Code2 size={48} className="skill-icon" /> },
  { name: "Javascript", icon: <Code2 size={48} className="skill-icon" /> },
  { name: "SQL", icon: <Database size={48} className="skill-icon" /> },
  {
    name: "Git & GitHub",
    icon: <GitBranch size={48} className="skill-icon" />,
  },
  {
    name: "Cloud (Azure)",
    icon: <Cloud size={48} className="skill-icon" />,
  },
  { name: "Google Looker Studio", icon: <ChartBar size={48} className="skill-icon" /> },
];
