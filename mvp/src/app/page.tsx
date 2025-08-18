"use client"
import Link from "next/link"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-900">EduMatch</h1>
          <p className="text-gray-600">Connect students with educators</p>
        </div>
        
        <div className="space-y-3">
          <Link href="/educators" className="block">
            <button className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              I am an Educator
            </button>
          </Link>
          <Link href="/students" className="block">
            <button className="w-full py-4 px-6 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
              I am a Student
            </button>
          </Link>
        </div>
      </div>
    </main>
  )
}