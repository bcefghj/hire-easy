import {
  LayoutDashboard,
  Table2,
  BookOpen,
  Globe,
  ClipboardList,
  Presentation,
  CalendarDays,
  Briefcase,
  Settings,
  Database,
  Sparkles,
  BrainCircuit,
  Image,
  Grip,
  type LucideProps
} from 'lucide-react'

const MAP: Record<string, React.ComponentType<LucideProps>> = {
  LayoutDashboard,
  Table2,
  BookOpen,
  Globe,
  ClipboardList,
  Presentation,
  CalendarDays,
  Briefcase,
  Settings,
  Database,
  Sparkles,
  BrainCircuit,
  Image,
  Grip
}

export function Icon({ name, ...props }: { name: string } & LucideProps): JSX.Element | null {
  const C = MAP[name]
  return C ? <C {...props} /> : null
}
