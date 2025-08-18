"use client";

import { useCreateSessionRequestMutation, useGetProjectsQuery, useGetUsersQuery } from "@/graphql/generated";
import Link from "next/link";
import { useState } from "react";

export default function StudentsPage() {
  const [activeTab, setActiveTab] = useState("educators");
  const { data: usersData } = useGetUsersQuery();
  const { data: projectsData } = useGetProjectsQuery();
  const [createSessionRequest] = useCreateSessionRequestMutation();

  // Mock student ID for demo - in real app, this would come from auth
  const currentStudentId = usersData?.users.find(u => u.role === "STUDENT")?.id || "";

  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [submissionForm, setSubmissionForm] = useState({
    content: "",
    fileUrl: "",
  });

  const educators = usersData?.users.filter(user => user.role === "EDUCATOR") || [];
  const projects = projectsData?.projects || [];

  const handleRequestSession = async (educatorId: string) => {
    if (!currentStudentId) return;

    try {
      await createSessionRequest({
        variables: {
          studentId: currentStudentId,
          educatorId,
        },
      });
      alert("Session request sent successfully!");
    } catch (error) {
      console.error("Error requesting session:", error);
    }
  };

  const handleSubmitProject = (e: React.FormEvent) => {
    e.preventDefault();
    // This would create a submission - we'll need to add this mutation
    alert("Project submission functionality coming soon!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: "educators", label: "Browse Educators" },
              { id: "projects", label: "Project Marketplace" },
              { id: "submissions", label: "My Submissions" },
              { id: "requests", label: "My Session Requests" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Browse Educators Tab */}
          {activeTab === "educators" && (
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
                Available Educators
              </h3>
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {educators.map((educator) => (
                  <div key={educator.id} className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                            <span className="text-sm font-medium text-white">
                              {educator.fullName.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg leading-6 font-medium text-gray-900">
                            {educator.fullName}
                          </h3>
                          <p className="text-sm text-gray-500">{educator.expertise || "General Teaching"}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="text-sm text-gray-600 mb-3">
                          <strong>Available Times:</strong>
                          <p className="text-xs text-gray-500 mt-1">
                            Availability system coming soon...
                          </p>
                        </div>
                        
                        <button
                          onClick={() => handleRequestSession(educator.id)}
                          className="w-full bg-green-600 text-white py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                          Request Session
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {educators.length === 0 && (
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No educators available</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Check back later for available educators.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Project Marketplace Tab */}
          {activeTab === "projects" && (
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
                Project Marketplace
              </h3>
              
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {projects.map((project) => (
                  <div key={project.id} className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                      <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      
                      {project.description && (
                        <p className="text-sm text-gray-600 mb-3">
                          {project.description}
                        </p>
                      )}
                      
                      <div className="mt-4">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="w-full bg-blue-600 text-white py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          View Details & Submit
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {projects.length === 0 && (
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No projects available</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Projects will appear here once educators create them.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* My Submissions Tab */}
          {activeTab === "submissions" && (
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  My Project Submissions
                </h3>
                
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No submissions yet</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Your project submissions will appear here once you start submitting work.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* My Session Requests Tab */}
          {activeTab === "requests" && (
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  My Session Requests
                </h3>
                
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No session requests</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Your mentorship session requests will appear here.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedProject.title}
                </h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {selectedProject.description && (
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">Description:</h4>
                  <p className="text-gray-700">{selectedProject.description}</p>
                </div>
              )}
              
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Requirements:</h4>
                <p className="text-gray-700 whitespace-pre-wrap">{selectedProject.requirement}</p>
              </div>

              <form onSubmit={handleSubmitProject} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Your Answer
                  </label>
                  <textarea
                    value={submissionForm.content}
                    onChange={(e) => setSubmissionForm({...submissionForm, content: e.target.value})}
                    rows={4}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your project solution here..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    File URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={submissionForm.fileUrl}
                    onChange={(e) => setSubmissionForm({...submissionForm, fileUrl: e.target.value})}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                    placeholder="https://example.com/your-file"
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Submit Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}