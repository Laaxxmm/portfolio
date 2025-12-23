import { LucideIcon } from "lucide-react";

export interface ProjectStats {
  label: string;
  value: string;
  icon: LucideIcon;
  description: string;
}

export interface TechItem {
  name: string;
  category: 'Design' | 'Frontend' | 'Backend' | 'Mobile';
  icon?: string; // URL or simplified representation
}

export interface ExperienceNode {
  year: string;
  title: string;
  company: string;
  description: string;
}