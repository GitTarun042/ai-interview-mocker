"use client";

import React, { useEffect, useState } from 'react';
import { getInterviewDetails, saveUserAnswer } from '@/actions/interviewActions';
import Webcam from 'react-webcam';
import { Button } from '@/components/ui/button';
import { Lightbulb, Volume2 } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

function StartInterview({ params }) {
  const [interviewData, setInterviewData] = useState(null);
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { user } = useUser();
  const router = useRouter();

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

  const SaveUserAnswer = async () => {
    if (!userAnswer || userAnswer.trim() === '') {
      alert('Please provide an answer before saving.');
      return;
    }

    setSaving(true);
    console.log('Saving answer:', userAnswer);

    const result = await saveUserAnswer({
      mockIdRef: interviewData.mockId,
      question: mockInterviewQuestion[activeQuestionIndex]?.question,
      correctAns: mockInterviewQuestion[activeQuestionIndex]?.answer,
      userAns: userAnswer,
      userEmail: user?.primaryEmailAddress?.emailAddress,
    });

    if (result.success) {
      console.log('Answer saved successfully');
      setUserAnswer('');
      setSaving(false);
      
      if (activeQuestionIndex < mockInterviewQuestion.length - 1) {
        setActiveQuestionIndex(activeQuestionIndex + 1);
      } else {
        router.push(`/dashboard/interview/${interviewData.mockId}/feedback`);
      }
    } else {
      alert('Failed to save answer: ' + result.error);
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        {/* Questions Section */}
        <div className="flex flex-col gap-5">
          <div className="p-5 border rounded-lg bg-yellow-50 border-yellow-300">
            <div className="flex gap-2 items-center text-yellow-700 mb-2">
              <Lightbulb className="h-5 w-5" />
              <strong>Information</strong>
            </div>
            <p className="text-sm text-yellow-700">
              Answer each question in the text area below. At the end of the interview, you will receive detailed feedback comparing your answers with the correct ones.
            </p>
          </div>

          <div className="p-5 border rounded-lg bg-white shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                {activeQuestionIndex + 1}
              </span>
              <h2 className="text-sm font-medium text-gray-500">
                Question {activeQuestionIndex + 1} of {mockInterviewQuestion.length}
              </h2>
            </div>
            <h2 className="text-lg font-semibold mb-4">
              {mockInterviewQuestion[activeQuestionIndex]?.question}
            </h2>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Answer:
              </label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full min-h-[200px] p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                placeholder="Type your answer here..."
              />
              <p className="text-xs text-gray-500 mt-2">
                {userAnswer.length} characters
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={SaveUserAnswer}
              className="flex-1"
              disabled={saving || !userAnswer.trim()}
            >
              {saving ? (
                'Saving...'
              ) : activeQuestionIndex === mockInterviewQuestion.length - 1 ? (
                'Submit & View Feedback'
              ) : (
                'Save & Next Question'
              )}
            </Button>
          </div>

          {activeQuestionIndex > 0 && (
            <Button
              onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}
              variant="outline"
              className="w-full"
              disabled={saving}
            >
              Previous Question
            </Button>
          )}
        </div>

        {/* Webcam Section */}
        <div className="flex flex-col gap-5">
          <div className="border rounded-lg p-5 bg-white shadow-sm">
            <Webcam
              mirrored={true}
              style={{
                height: 400,
                width: '100%',
                borderRadius: '8px',
              }}
            />
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Volume2 className="h-5 w-5" />
              <strong className="text-sm">Note:</strong>
            </div>
            <p className="text-sm text-gray-600">
              Your video is displayed for your reference only. We do not record or store any video data.
            </p>
          </div>

          <div className="border rounded-lg p-4 bg-blue-50 border-blue-200">
            <p className="text-sm text-blue-700">
              <strong>Tip:</strong> Take your time to think before answering. You can navigate between questions using the Previous button.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StartInterview;
