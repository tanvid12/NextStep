import { BarChart, Users, GraduationCap, Map, Brain, BookOpen, Award, Compass, type LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface FeatureCardProps {
  title: string
  description: string
  icon: string
}

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  const iconMap: Record<string, LucideIcon> = {
    BarChart,
    Users,
    GraduationCap,
    Map,
    Brain,
    BookOpen,
    Award,
    Compass,
  }

  const IconComponent = iconMap[icon] || Users

  return (
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
      <CardHeader className="pb-2">
        <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
          <IconComponent className="h-6 w-6 text-teal-600" />
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  )
}
