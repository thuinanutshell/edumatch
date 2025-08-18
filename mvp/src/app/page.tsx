"use client"
import Link from "next/link"

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center h-screen space-y-6">
      <h1 className="text-3xl font-bold">Welcome to EduMatch MVP</h1>
      <div className="space-x-4">
        <Link href="/educators">
          <button className="px-6 py-3 rounded-xl bg-blue-600 text-white">Educator</button>
        </Link>
        <Link href="/students">
          <button className="px-6 py-3 rounded-xl bg-green-600 text-white">Student</button>
        </Link>
      </div>
    </main>
  )
}
