"use client";

import { useCreateSessionRequestMutation, useGetProjectsQuery, useGetUsersQuery } from "@/graphql/generated";
import Link from "next/link";
import { useState } from "react";
import "../globals.css";

export default function StudentsPage() {
  const [activeTab, setActiveTab] = useState("educators");
  const { data: usersData } = useGetUsersQuery();
  const { data: projectsData } = useGetProjectsQuery();
  const [createSessionRequest] = useCreateSessionRequestMutation();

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
      alert("Session request sent!");
    } catch (error) {
      console.error("Error requesting session:", error);
    }
  };

  const handleSubmitProject = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Project submission functionality coming soon!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm">
            ← Home
          </Link>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: "educators", label: "Educators" },
              { id: "projects", label: "Projects" },
              { id: "submissions", label: "My Work" },
              { id: "requests", label: "Requests" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === tab.id
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto p-4">
        {/* Educators Tab */}
        {activeTab === "educators" && (
          <div>
            <h3 className="text-lg font-medium mb-6">Available Educators</h3>
            
            {educators.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {educators.map((educator) => (
                  <div key={educator.id} className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                        {educator.fullName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900">{educator.fullName}</h4>
                        <p className="text-sm text-gray-600">{educator.expertise || "General Teaching"}</p>
                        <button
                          onClick={() => handleRequestSession(educator.id)}
                          className="mt-3 w-full bg-green-600 text-white py-2 px-3 rounded-md text-sm hover:bg-green-700"
                        >
                          Request Session
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-12 text-center text-gray-500 shadow-sm">
                <div className="w-12 h-12 mx-auto mb-4 text-gray-300">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 000-2H9z"/>
                    <path fillRule="evenodd" d="M20 13c0 2-1.5 3-4 3h-4c-2.5 0-4-1-4-3V6a3 3 0 013-3h6a3 3 0 013 3v7z"/>
                  </svg>
                </div>
                <p>No educators available</p>
                <p className="text-sm mt-1">Check back later</p>
              </div>
            )}
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <div>
            <h3 className="text-lg font-medium mb-6">Available Projects</h3>
            
            {projects.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {projects.map((project) => (
                  <div key={project.id} className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-medium text-gray-900 mb-2">{project.title}</h4>
                    {project.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-3">{project.description}</p>
                    )}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full bg-blue-600 text-white py-2 px-3 rounded-md text-sm hover:bg-blue-700"
                    >
                      View & Submit
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-12 text-center text-gray-500 shadow-sm">
                <div className="w-12 h-12 mx-auto mb-4 text-gray-300">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V8z"/>
                  </svg>
                </div>
                <p>No projects available</p>
                <p className="text-sm mt-1">Projects will appear once educators create them</p>
              </div>
            )}
          </div>
        )}

        {/* Submissions Tab */}
        {activeTab === "submissions" && (
          <div className="bg-white rounded-lg p-12 text-center text-gray-500 shadow-sm">
            <div className="w-12 h-12 mx-auto mb-4 text-gray-300">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2v1a1 1 0 001 1h6a1 1 0 001-1V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z"/>
              </svg>
            </div>
            <h3 className="font-medium mb-2">My Submissions</h3>
            <p>No submissions yet</p>
            <p className="text-sm mt-1">Your project submissions will appear here</p>
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <div className="bg-white rounded-lg p-12 text-center text-gray-500 shadow-sm">
            <div className="w-12 h-12 mx-auto mb-4 text-gray-300">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"/>
              </svg>
            </div>
            <h3 className="font-medium mb-2">My Session Requests</h3>
            <p>No requests yet</p>
            <p className="text-sm mt-1">Your session requests will appear here</p>
          </div>
        )}
      </main>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">{selectedProject.title}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {selectedProject.description && (
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-gray-700 text-sm">{selectedProject.description}</p>
                </div>
              )}
              
              <div className="mb-6">
                <h4 className="font-medium mb-2">Requirements</h4>
                <p className="text-gray-700 text-sm whitespace-pre-wrap">{selectedProject.requirement}</p>
              </div>

              <form onSubmit={handleSubmitProject} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Solution</label>
                  <textarea
                    value={submissionForm.content}
                    onChange={(e) => setSubmissionForm({...submissionForm, content: e.target.value})}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your solution here..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">File URL (optional)</label>
                  <input
                    type="url"
                    value={submissionForm.fileUrl}
                    onChange={(e) => setSubmissionForm({...submissionForm, fileUrl: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    placeholder="https://..."
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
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