export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface MetricCard {
  value: string;
  label: string;
}

export interface TechSkill {
  name: string;
}

export interface ProjectItem {
  title: string;
  category?: string;
  image: string;
  alt: string;
  dataAlt: string;
  isLarge?: boolean;
  actionText?: string;
  actionLink?: string;
  description?: string;
}

export interface ExperienceItem {
  yearRange: string;
  tagClass: string;
  title: string;
  company: string;
  description: string;
  alignLeft?: boolean;
}
