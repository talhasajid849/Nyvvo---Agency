import {
  Calendar,
  Send,
  Users,
  GraduationCap,
  Search,
  MessageSquare,
  LayoutDashboard,
  Briefcase,
  Video,
  Wine,
  Target,
  UtensilsCrossed,
  Mail,
  ShoppingBag,
  TrendingUp,
  Building2,
  HeartPulse,
  Dumbbell,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

export const caseStudyIconMap: Record<string, LucideIcon> = {
  Calendar,
  Send,
  Users,
  GraduationCap,
  Search,
  MessageSquare,
  LayoutDashboard,
  Briefcase,
  Video,
  Wine,
  Target,
  UtensilsCrossed,
  Mail,
  ShoppingBag,
  TrendingUp,
  Building2,
  HeartPulse,
  Dumbbell,
}

export function getCaseStudyIcon(name: string): LucideIcon {
  return caseStudyIconMap[name] ?? Sparkles
}
