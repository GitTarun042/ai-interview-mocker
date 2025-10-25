"use client";

import React, { useEffect, useState } from 'react';
import AddNewInterview from './_components/AddNewInterview';
import { useUser } from '@clerk/nextjs';
import { getUserInterviews } from '@/actions/interviewActions';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Calendar, FileText } from 'lucide-react';

function Dashboard() {
  const { user } = useUser();
  const [interviewList, setInterviewList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      if (!user?.primaryEmailAddress?.emailAddress) {
        setLoading(false);
        return;
      }
      
      try {
        const result = await getUserInterviews(user.primaryEmailAddress.emailAddress);
        
        if (result.success) {
          setInterviewList(result.data);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching interviews:', error);
        setLoading(false);
      }
    };

    fetchInterviews();
  }, [user?.primaryEmailAddress?.emailAddress]);

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-gray-600 text-lg">
              Create and manage your AI-powered mock interviews
            </p>
          </div>
          <div className="flex gap-3">
            <div className="text-center px-6 py-3 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-2xl font-bold text-blue-600">{interviewList.length}</p>
              <p className="text-xs text-gray-600">Interviews</p>
            </div>
            <div className="text-center px-6 py-3 bg-green-50 rounded-xl border border-green-100">
              <p className="text-2xl font-bold text-green-600">{interviewList.length}</p>
              <p className="text-xs text-gray-600">Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create New Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-3xl">🚀</span>
          Get Started
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AddNewInterview />
        </div>
      </div>

      {/* Previous Interviews Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span className="text-3xl">📋</span>
            Your Interviews
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : interviewList.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No interviews yet
              </h3>
              <p className="text-gray-600 mb-6">
                Create your first AI mock interview to get started with practice
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interviewList.map((interview, index) => (
              <InterviewCard key={index} interview={interview} />
            ))}
          </div>
        )}
      </div>

      {/* Quick Tips Section */}
      <div className="grid md:grid-cols-3 gap-6">
        <TipCard
          icon="💡"
          title="Practice Regularly"
          description="Consistent practice improves your interview performance significantly"
          color="bg-yellow-50 border-yellow-200"
        />
        <TipCard
          icon="🎯"
          title="Review Feedback"
          description="Analyze AI feedback to identify areas for improvement"
          color="bg-blue-50 border-blue-200"
        />
        <TipCard
          icon="📊"
          title="Track Progress"
          description="Monitor your scores and improvement over time"
          color="bg-green-50 border-green-200"
        />
      </div>
    </div>
  );
}

function InterviewCard({ interview }) {
  const createdDate = new Date(interview.createdAt).toLocaleDateString();
  
  return (
    <div className="bg-white rounded-xl border shadow-sm hover:shadow-lg transition-all p-6 group">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
          Active
        </span>
      </div>

      <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
        {interview.jobPosition}
      </h3>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {interview.jobDesc}
      </p>

      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Calendar className="w-4 h-4" />
        <span>{createdDate}</span>
      </div>

      <div className="flex gap-2 pt-4 border-t">
        <Link href={`/dashboard/interview/${interview.mockId}/feedback`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">
            Feedback
          </Button>
        </Link>
        <Link href={`/dashboard/interview/${interview.mockId}`} className="flex-1">
          <Button size="sm" className="w-full">
            Start
          </Button>
        </Link>
      </div>
    </div>
  );
}

function TipCard({ icon, title, description, color }) {
  return (
    <div className={`p-6 rounded-xl border-2 ${color} hover:shadow-md transition-all`}>
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default Dashboard;
