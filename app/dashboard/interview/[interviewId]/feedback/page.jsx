"use client";

import React, { useEffect, useState } from 'react';
import { getUserAnswers } from '@/actions/interviewActions';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { chatSession } from '@/utils/GeminiAIModal';

function Feedback({ params }) {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzingFeedback, setAnalyzingFeedback] = useState(false);
  const router = useRouter();

  // Declare the function BEFORE useEffect
  const analyzeAnswersWithAI = async (answers) => {
    setAnalyzingFeedback(true);
    const analyzedAnswers = [];

    for (const answer of answers) {
      try {
        // AI prompt to evaluate answer
        const prompt = `You are an interview evaluator. Compare the following:

Question: ${answer.question}

Expected Answer: ${answer.correctAns}

User's Answer: ${answer.userAns}

Based on semantic meaning and correctness (not exact word match), provide:
1. A rating out of 10
2. Brief feedback (2-3 sentences)

Respond ONLY in this JSON format:
{"rating": <number 1-10>, "feedback": "<your feedback>"}`;

        const result = await chatSession.sendMessage(prompt);
        const responseText = result.response.text().trim();
        
        // Clean and parse response
        let cleanResponse = responseText.replace(/``````/g, '').trim();
        const aiEvaluation = JSON.parse(cleanResponse);

        analyzedAnswers.push({
          ...answer,
          rating: aiEvaluation.rating,
          feedback: aiEvaluation.feedback
        });
      } catch (error) {
        console.error('Error analyzing answer:', error);
        // Fallback rating if AI fails
        analyzedAnswers.push({
          ...answer,
          rating: 5,
          feedback: 'Unable to generate AI feedback. Please review manually.'
        });
      }
    }

    setFeedbackList(analyzedAnswers);
    setAnalyzingFeedback(false);
  };

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const unwrappedParams = await params;
        const result = await getUserAnswers(unwrappedParams.interviewId);
        
        if (result.success) {
          // Analyze each answer with AI
          await analyzeAnswersWithAI(result.data);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching feedback:', error);
        setLoading(false);
      }
    };

    fetchFeedback();
  }, [params]);

  const calculateOverallRating = () => {
    if (feedbackList.length === 0) return 0;
    const totalRating = feedbackList.reduce((sum, item) => sum + (item.rating || 0), 0);
    return (totalRating / feedbackList.length).toFixed(1);
  };

  if (loading || analyzingFeedback) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mb-4"></div>
        <p className="text-lg text-gray-600">
          {analyzingFeedback ? 'Analyzing your answers with AI...' : 'Loading feedback...'}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold mb-2 bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Congratulations! 🎉
        </h2>
        <p className="text-gray-600 text-lg">Here is your interview feedback</p>
      </div>

      {/* Overall Rating Card */}
      <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl mb-2 opacity-90">Your Overall Rating</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-bold">{calculateOverallRating()}</span>
              <span className="text-3xl opacity-80">/10</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg opacity-90">Questions Answered</p>
            <p className="text-5xl font-bold">{feedbackList.length}</p>
          </div>
        </div>
      </div>

      {/* Individual Question Feedback */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold mb-4">Interview Questions & Feedback</h3>
        
        {feedbackList.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border">
            <p className="text-gray-600">No feedback available</p>
          </div>
        ) : (
          feedbackList.map((item, index) => (
            <FeedbackCard key={index} feedback={item} index={index} />
          ))
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <Button 
          onClick={() => router.push('/dashboard')}
          size="lg"
          className="flex-1"
        >
          Go to Dashboard
        </Button>
        <Button 
          onClick={() => window.location.reload()}
          size="lg"
          variant="outline"
          className="flex-1"
        >
          Retry Interview
        </Button>
      </div>
    </div>
  );
}

function FeedbackCard({ feedback, index }) {
  const [isOpen, setIsOpen] = useState(false);

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-green-600 bg-green-50 border-green-200';
    if (rating >= 5) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRatingEmoji = (rating) => {
    if (rating >= 8) return '🌟';
    if (rating >= 5) return '👍';
    return '💪';
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-all">
        <CollapsibleTrigger className="w-full p-6 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                  {index + 1}
                </span>
                <span className={`px-3 py-1 rounded-full border-2 font-bold ${getRatingColor(feedback.rating)}`}>
                  {getRatingEmoji(feedback.rating)} {feedback.rating}/10
                </span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">
                {feedback.question}
              </h4>
              <p className="text-sm text-gray-600 italic">
                {feedback.feedback}
              </p>
            </div>
            <Button variant="ghost" size="sm">
              {isOpen ? <ChevronUp /> : <ChevronDown />}
            </Button>
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="px-6 pb-6 space-y-4 border-t pt-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h5 className="font-semibold text-blue-900 mb-2">✓ Expected Answer:</h5>
              <p className="text-gray-700">{feedback.correctAns}</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h5 className="font-semibold text-purple-900 mb-2">📝 Your Answer:</h5>
              <p className="text-gray-700">{feedback.userAns}</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h5 className="font-semibold text-green-900 mb-2">💡 AI Feedback:</h5>
              <p className="text-gray-700">{feedback.feedback}</p>
            </div>
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

export default Feedback;
