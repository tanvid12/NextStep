import { Button } from "@/components/ui/button"
import Image from "next/image"
import FeatureCard from "@/components/feature-card"
import AiAdvisorSection from "@/components/ai-advisor-section"
import TestimonialSection from "@/components/testimonial-section"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white">
        <div className="container mx-auto px-6 py-16 md:py-24 lg:py-32 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Discover Your Path to a Fulfilling Career
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Explore opportunities, uncover your strengths, and get expert guidance to build the future you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
                Take Assessment
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Find a Mentor
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <Image
              src="/placeholder.svg?height=400&width=500"
              alt="Career guidance illustration"
              width={500}
              height={400}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              title="Personalized Career Assessments"
              description="Identify strengths, interests, and suitable career paths."
              icon="BarChart"
            />
            <FeatureCard
              title="Expert Guidance & Mentorship"
              description="Connect with industry professionals for advice."
              icon="Users"
            />
            <FeatureCard
              title="Educational Resources"
              description="Access courses, certifications, and skill-building programs."
              icon="GraduationCap"
            />
            <FeatureCard
              title="Career Roadmaps"
              description="Step-by-step guidance to achieve career goals."
              icon="Map"
            />
          </div>
        </div>
      </section>

      {/* AI Advisor Section */}
      <AiAdvisorSection />

      {/* Testimonials */}
      <TestimonialSection />

      {/* CTA Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Take the Next Step?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have transformed their careers with our guidance.
          </p>
          <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
            Get Started Today
          </Button>
        </div>
      </section>
    </div>
  )
}
