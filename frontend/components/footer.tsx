import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="mt-8 md:mt-0">
          <p className="text-center text-xs leading-5 text-gray-500 md:text-left">
            &copy; {new Date().getFullYear()} NextStep. All rights reserved.
          </p>
        </div>
        <div className="flex justify-center space-x-6 md:order-2">
          <nav className="flex space-x-6">
            <Link href="/about" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
              About
            </Link>
            <Link href="/privacy" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
              Terms
            </Link>
            <Link href="/contact" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
