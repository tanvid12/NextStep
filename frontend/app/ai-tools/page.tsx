import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, FileText, MessageSquare, Video } from "lucide-react"
import Link from "next/link"

export default function AiToolsPage() {
  const tools = [
    {
      title: "AI Career Advisor",
      description: "Get personalized career recommendations and advice based on your profile and goals.",
      icon: Bot,
      href: "/ai-tools/career-advisor",
    },
    {
      title: "Resume Builder & Analyzer",
      description: "Create a professional resume and get AI-powered feedback to improve it.",
      icon: FileText,
      href: "/ai-tools/resume-builder",
    },
    {
      title: "Interview Coach",
      description: "Practice interviews with our AI coach and receive feedback to improve your performance.",
      icon: MessageSquare,
      href: "/ai-tools/interview-coach",
    },
    {
      title: "Video Interview Analyzer",
      description: "Upload practice interview videos and get AI feedback on your body language and delivery.",
      icon: Video,
      href: "/ai-tools/video-analyzer",
    },
  ]

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">AI Career Tools</h1>
        <p className="text-lg text-gray-600">
          Leverage the power of artificial intelligence to accelerate your career growth and make informed decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {tools.map((tool, index) => {
          const Icon = tool.icon
          return (
            <Card key={index} className="border shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-teal-600" />
                </div>
                <CardTitle>{tool.title}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href={tool.href} className="w-full">
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">Try Now</Button>
                </Link>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <div className="mt-16 max-w-3xl mx-auto">
        <Card className="border-none bg-gradient-to-r from-teal-500 to-emerald-600 text-white">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4">Ask our AI Career Advisor</h2>
            <p className="mb-6">
              Get personalized career recommendations, resume tips, and interview prep instantly. Type your question or
              career goal below to get started!
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="E.g., How can I transition to a career in data science?"
                className="flex-1 px-4 py-2 rounded-md text-gray-800"
              />
              <Button variant="secondary">Ask AI</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
