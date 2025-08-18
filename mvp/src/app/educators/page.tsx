"use client";

import { useState } from "react";
import { useGetUsersQuery, useCreateProjectMutation, useGetSessionRequestsQuery } from "@/graphql/generated";
import Link from "next/link";
import "../globals.css"

export default function EducatorsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const { data: usersData, loading: usersLoading } = useGetUsersQuery();
  const { data: sessionRequestsData } = useGetSessionRequestsQuery();
  const [createProject, { loading: creatingProject }] = useCreateProjectMutation();

  // Mock educator ID for demo - in real app, this would come from auth
  const currentEducatorId = usersData?.users.find(u => u.role === "EDUCATOR")?.id || "";

  const [projectForm, setProjectForm] = useState({
    title: "",
    requirement: "",
    description: "",
  });

  const [profileForm, setProfileForm] = useState({
    fullName: "",
    expertise: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEducatorId) return;

    try {
      await createProject({
        variables: {
          ...projectForm,
          educatorId: currentEducatorId,
        },
        refetchQueries: ['GetProjects'],
      });
      setProjectForm({ title: "", requirement: "", description: "" });
      alert("Project created successfully!");
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Error creating project. Please try again.");
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile save functionality coming soon!");
  };

  // Filter session requests for current educator
  const educatorSessionRequests = sessionRequestsData?.sessionRequests.filter(
    request => request.educator.id === currentEducatorId
  ) || [];

  if (usersLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "profile", label: "Profile & Availability", icon: "👤" },
    { id: "projects", label: "Post Projects", icon: "📝" },
    { id: "submissions", label: "Review Submissions", icon: "📋" },
    { id: "requests", label: `Session Requests${educatorSessionRequests.length ? ` (${educatorSessionRequests.length})` : ''}`, icon: "📅" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Educator Dashboard</h1>
              <p className="mt-1 text-sm text-gray-500">Manage your teaching activities and student interactions</p>
            </div>
            <Link href="/" className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200">
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-6 font-medium text-sm rounded-t-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-600 border-b-2 border-blue-500"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Profile & Availability Tab */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Profile & Availability Setup</h2>
              <p className="mt-1 text-sm text-gray-500">Configure your profile information and teaching availability</p>
            </div>
            
            <div className="p-8">
              <form onSubmit={handleSaveProfile} className="space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileForm.fullName}
                      onChange={(e) => setProfileForm({...profileForm, fullName: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Areas of Expertise
                    </label>
                    <textarea
                      value={profileForm.expertise}
                      onChange={(e) => setProfileForm({...profileForm, expertise: e.target.value})}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Describe your areas of expertise, teaching background, and subjects you specialize in..."
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Availability Schedule</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Available Date
                      </label>
                      <input
                        type="date"
                        value={profileForm.date}
                        onChange={(e) => setProfileForm({...profileForm, date: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Start Time
                      </label>
                      <input
                        type="time"
                        value={profileForm.startTime}
                        onChange={(e) => setProfileForm({...profileForm, startTime: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        End Time
                      </label>
                      <input
                        type="time"
                        value={profileForm.endTime}
                        onChange={(e) => setProfileForm({...profileForm, endTime: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-sm"
                >
                  Save Profile & Availability
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Post Projects Tab */}
        {activeTab === "projects" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Create New Project</h2>
              <p className="mt-1 text-sm text-gray-500">Design engaging projects for students to work on</p>
            </div>
            
            <div className="p-8">
              <form onSubmit={handleCreateProject} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    placeholder="Enter a compelling project title"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Project Description
                  </label>
                  <textarea
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    placeholder="Provide a brief overview of what this project is about..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Detailed Requirements
                  </label>
                  <textarea
                    value={projectForm.requirement}
                    onChange={(e) => setProjectForm({...projectForm, requirement: e.target.value})}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    placeholder="Detail the project requirements, learning objectives, deliverables, and evaluation criteria..."
                    required
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Attach Resources (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="text-sm text-gray-600">
                      <label className="cursor-pointer font-medium text-green-600 hover:text-green-500">
                        Upload files
                        <input type="file" className="sr-only" multiple />
                      </label>
                      <span> or drag and drop</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">PNG, JPG, PDF up to 10MB each</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={creatingProject}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-sm"
                >
                  {creatingProject ? "Creating Project..." : "Create Project"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Review Submissions Tab */}
        {activeTab === "submissions" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Project Submissions</h2>
              <p className="mt-1 text-sm text-gray-500">Review and provide feedback on student work</p>
            </div>
            
            <div className="p-8">
              <div className="text-center py-16">
                <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No submissions yet</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Student submissions will appear here once they start working on your projects. Create some engaging projects to get started!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Session Requests Tab */}
        {activeTab === "requests" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Session Requests</h2>
              <p className="mt-1 text-sm text-gray-500">Manage mentorship session requests from students</p>
            </div>
            
            <div className="p-8">
              {educatorSessionRequests.length > 0 ? (
                <div className="space-y-4">
                  {educatorSessionRequests.map((request) => (
                    <div key={request.id} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-blue-100 rounded-full p-3">
                            <span className="text-blue-600 font-semibold text-lg">
                              {request.student.fullName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">
                              {request.student.fullName}
                            </h4>
                            <p className="text-sm text-gray-500">
                              Status: <span className={`font-semibold ${
                                request.status === 'PENDING' ? 'text-yellow-600' :
                                request.status === 'ACCEPTED' ? 'text-green-600' :
                                'text-red-600'
                              }`}>
                                {request.status}
                              </span>
                            </p>
                          </div>
                        </div>
                        {request.status === 'PENDING' && (
                          <div className="flex space-x-3">
                            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                              Accept
                            </button>
                            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                              Decline
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                    <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No session requests</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    Students will be able to request mentorship sessions with you based on your availability.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}