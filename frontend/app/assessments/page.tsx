import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Compass, Lightbulb, Target } from "lucide-react"

export default function AssessmentsPage() {
  const assessments = [
    {
      title: "Career Interest Assessment",
      description: "Discover career paths that align with your interests and passions.",
      icon: Compass,
      duration: "15 minutes",
      questions: 40,
    },
    {
      title: "Skills Assessment",
      description: "Identify your strongest skills and areas for development.",
      icon: Target,
      duration: "20 minutes",
      questions: 50,
    },
    {
      title: "Personality Assessment",
      description: "Understand how your personality traits align with different work environments.",
      icon: Brain,
      duration: "25 minutes",
      questions: 60,
    },
    {
      title: "Work Values Assessment",
      description: "Clarify what you value most in your work and career.",
      icon: Lightbulb,
      duration: "10 minutes",
      questions: 30,
    },
  ]

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Career Assessments</h1>
        <p className="text-lg text-gray-600">
          Our scientifically validated assessments help you understand your strengths, interests, and ideal career
          paths.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {assessments.map((assessment, index) => {
          const Icon = assessment.icon
          return (
            <Card key={index} className="border shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-teal-600" />
                </div>
                <CardTitle>{assessment.title}</CardTitle>
                <CardDescription>{assessment.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Duration: {assessment.duration}</span>
                  <span>{assessment.questions} questions</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">Start Assessment</Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <div className="mt-16 max-w-3xl mx-auto bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Why Take Our Assessments?</h2>
        <ul className="space-y-4">
          <li className="flex gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 text-sm font-bold">1</span>
            </div>
            <p>
              <span className="font-semibold">Scientifically validated</span> - Our assessments are based on established
              career development theories and validated by experts.
            </p>
          </li>
          <li className="flex gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 text-sm font-bold">2</span>
            </div>
            <p>
              <span className="font-semibold">Personalized insights</span> - Receive detailed reports tailored to your
              unique profile and preferences.
            </p>
          </li>
          <li className="flex gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
              <span className="text-teal-600 text-sm font-bold">3</span>
            </div>
            <p>
              <span className="font-semibold">Actionable recommendations</span> - Get specific career suggestions and
              development plans based on your results.
            </p>
          </li>
        </ul>
      </div>
    </div>
  )
}
