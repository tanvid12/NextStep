import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

interface AssessmentQuestion {
  id: number
  question: string
  options: string[]
}

// Mock assessment data
const assessmentData: Record<string, { title: string; description: string; questions: AssessmentQuestion[] }> = {
  "career-interest": {
    title: "Career Interest Assessment",
    description: "Discover career paths that align with your interests and passions.",
    questions: [
      {
        id: 1,
        question: "I enjoy solving complex problems and puzzles.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 2,
        question: "I prefer working with people rather than working alone.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 3,
        question: "I enjoy creating or designing things.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 4,
        question: "I like analyzing data and information.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 5,
        question: "I enjoy helping others learn new skills.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
    ],
  },
  skills: {
    title: "Skills Assessment",
    description: "Identify your strongest skills and areas for development.",
    questions: [
      {
        id: 1,
        question: "I am good at organizing and planning projects.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 2,
        question: "I communicate effectively with different types of people.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 3,
        question: "I can analyze complex information and draw conclusions.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 4,
        question: "I adapt quickly to new technologies and tools.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
      {
        id: 5,
        question: "I work well under pressure and meet deadlines.",
        options: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
      },
    ],
  },
}

export default async function AssessmentPage({ params }: { params: { type: string } }) {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  const assessmentType = params.type
  const assessment = assessmentData[assessmentType]

  if (!assessment) {
    redirect("/assessments")
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{assessment.title}</h1>
          <p className="text-gray-600">{assessment.description}</p>
        </div>

        <form action="/api/assessments" method="POST">
          <input type="hidden" name="type" value={assessmentType} />

          <div className="space-y-8">
            {assessment.questions.map((question) => (
              <Card key={question.id} className="border shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">{question.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup name={`question_${question.id}`} className="space-y-3">
                    {question.options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={String(index + 1)} id={`q${question.id}_option${index}`} />
                        <Label htmlFor={`q${question.id}_option${index}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button type="submit" size="lg" className="bg-teal-600 hover:bg-teal-700">
              Submit Assessment
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
