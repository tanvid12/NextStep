import RegisterForm from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-md mx-auto text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Join NextStep</h1>
        <p className="text-gray-600">Create an account to start your career journey</p>
      </div>
      <RegisterForm />
    </div>
  )
}
