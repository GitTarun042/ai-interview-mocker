"use client";

import React, { useEffect, useState } from 'react';
import { Lightbulb, WebcamIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getInterviewDetails } from '@/actions/interviewActions';
import Link from 'next/link';

function Interview({ params }) {
  const [interviewData, setInterviewData] = useState(null);
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const unwrappedParams = await params;
        const result = await getInterviewDetails(unwrappedParams.interviewId);

        if (result.success) {
          const jsonMockResp = JSON.parse(result.data.jsonMockResp);
          setMockInterviewQuestion(jsonMockResp);
          setInterviewData(result.data);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching interview:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [params]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading interview...</p>
        </div>
      </div>
    );
  }

  if (!interviewData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-500">Interview not found</h2>
          <Link href="/dashboard">
            <Button className="mt-4">Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-10">
      <h2 className="font-bold text-3xl mb-2">Let&apos;s Get Started</h2>
      <p className="text-gray-500 mb-8">Prepare for your AI-powered mock interview</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        {/* Left Column - Interview Details */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col p-6 rounded-lg border bg-white shadow-sm gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Job Role/Job Position</h3>
              <p className="text-lg font-semibold">{interviewData.jobPosition}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-sm font-medium text-gray-500 mb-1">Job Description/Tech Stack</h3>
              <p className="text-base">{interviewData.jobDesc}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-sm font-medium text-gray-500 mb-1">Years of Experience</h3>
              <p className="text-lg font-semibold">{interviewData.jobExperience} years</p>
            </div>
          </div>

          <div className="p-5 border rounded-lg border-yellow-300 bg-yellow-50">
            <div className="flex gap-2 items-start text-yellow-700 mb-2">
              <Lightbulb className="h-5 w-5 mt-0.5 shrink-0" />
              <strong className="text-base">Information</strong>
            </div>
            <p className="text-sm text-yellow-700 leading-relaxed">
              Enable Video Web Cam and Microphone to Start your AI Generated Mock
              Interview. This interview has <strong>{mockInterviewQuestion.length} questions</strong> which you
              can answer. At the end, you will receive a detailed report based on your
              answers. Note: We never record your video.
            </p>
          </div>
        </div>

        {/* Right Column - Webcam Section */}
        <div className="flex flex-col">
          <div className="flex flex-col items-center justify-center bg-gray-50 rounded-lg border p-8">
            <WebcamIcon className="h-48 w-48 text-gray-300 mb-6" />
            <p className="text-gray-500 mb-6 text-center">Camera will be enabled when you start</p>
            <Link href={`/dashboard/interview/${interviewData.mockId}/start`} className="w-full">
              <Button className="w-full py-6 text-lg font-semibold">
                Start Interview
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Questions Preview Section */}
      <div className="mt-12">
        <h2 className="font-bold text-2xl mb-6">Interview Questions Preview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockInterviewQuestion.map((question, index) => (
            <div 
              key={index} 
              className="p-5 border rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </span>
                <h3 className="font-semibold text-sm">Question {index + 1}</h3>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {question.question}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Interview;
