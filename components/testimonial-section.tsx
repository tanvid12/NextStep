import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "NextStep helped me discover my passion for UX design and guided me through a career transition that changed my life.",
    author: "Sarah J.",
    role: "UX Designer",
  },
  {
    quote:
      "The personalized assessment was eye-opening. It helped me understand my strengths and find a career path that truly fits me.",
    author: "Michael T.",
    role: "Data Analyst",
  },
  {
    quote:
      "The mentorship program connected me with an industry leader who provided invaluable guidance for my career growth.",
    author: "Priya K.",
    role: "Marketing Manager",
  },
]

export default function TestimonialSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Success Stories</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-md">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-teal-500 mb-4" />
                <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
