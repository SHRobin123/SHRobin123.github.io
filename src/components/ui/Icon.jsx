import {
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  Puzzle,
  Rocket,
  Sparkles,
  Sprout,
  Target,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";

// Icons that can be referenced by name from the data files.
// To use another icon from https://lucide.dev/icons, import it above
// and add it to this list.
const icons = {
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Layout,
  Lightbulb,
  Puzzle,
  Rocket,
  Sparkles,
  Sprout,
  Target,
  Terminal,
  Wrench,
  Zap,
};

export default function Icon({ name, ...props }) {
  const LucideIcon = icons[name] ?? Sparkles;
  return <LucideIcon aria-hidden="true" {...props} />;
}
