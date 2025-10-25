"use client";

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { chatSession } from '@/utils/GeminiAIModal';
import { LoaderCircle } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { saveInterview } from '@/actions/interviewActions';

function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobExperience, setJobExperience] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const questionCount = process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT || 5;
    const InputPrompt = `Generate ${questionCount} interview questions for a ${jobPosition} position with ${jobExperience} years experience using ${jobDesc}.

Return ONLY a JSON array. Each object must have "question" and "answer" fields.
Keep answers brief (2-3 sentences max).

Format:
[{"question":"...", "answer":"..."}]

No markdown, no explanations.`;

    try {
      const result = await chatSession.sendMessage(InputPrompt);
      let MockJsonResp = result.response.text();
      
      // Clean up the response
      MockJsonResp = MockJsonResp.replace(/``````/g, '').trim();
      
      console.log('AI Response:', MockJsonResp);
      console.log('Response length:', MockJsonResp.length);
      console.log('Raw AI Response:', MockJsonResp);
      console.log('Response ends with ]?', MockJsonResp.endsWith(']'));
      console.log('Last 100 characters:', MockJsonResp.slice(-100));
      
      // Check if response is complete
      if (!MockJsonResp.endsWith(']')) {
        console.error('Incomplete JSON response');
        alert('AI response was incomplete. Please try again.');
        setLoading(false);
        return;
      }
      
      // Validate JSON
      let parsedJson;
      try {
        parsedJson = JSON.parse(MockJsonResp);
        console.log('Parsed JSON:', parsedJson);
        console.log('Number of questions:', parsedJson.length);
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        console.error('Failed JSON:', MockJsonResp);
        alert('Failed to parse AI response. Please try again.');
        setLoading(false);
        return;
      }
      
      // Verify it's an array with questions
      if (!parsedJson || !Array.isArray(parsedJson) || parsedJson.length === 0) {
        console.error('Invalid JSON structure');
        alert('Invalid response format. Please try again.');
        setLoading(false);
        return;
      }
      
      // Save to database
      console.log("Calling saveInterview with data:", {
        jobPosition,
        jobDesc,
        jobExperience,
        createdBy: user?.primaryEmailAddress?.emailAddress,
      });

      const saveResult = await saveInterview({
        jsonMockResp: JSON.stringify(parsedJson),
        jobPosition: jobPosition,
        jobDesc: jobDesc,
        jobExperience: jobExperience,
        createdBy: user?.primaryEmailAddress?.emailAddress,
      });

      console.log("Save result received:", saveResult);

      if (saveResult && saveResult.success) {
        setOpenDialog(false);
        router.push("/dashboard/interview/" + saveResult.mockId);
      } else {
        console.error('Failed to save interview:', saveResult?.error);
        alert('Failed to save interview: ' + (saveResult?.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div>
      {/* STYLED CARD - Only styling changed */}
      <div
        className='group relative overflow-hidden p-10 border-2 border-dashed border-gray-300 rounded-2xl bg-white hover:border-blue-500 hover:bg-linear-to-br hover:from-blue-50 hover:to-purple-50 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105'
        onClick={() => setOpenDialog(true)}
      >
        {/* Animated background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-400 to-purple-400 opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-300 -mr-16 -mt-16"></div>
        
        <div className="relative text-center">
          {/* Icon with gradient background */}
          <div className="w-20 h-20 bg-linear-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          
          {/* Text content */}
          <h3 className='text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-2'>
            Create New Interview
          </h3>
          <p className="text-gray-600 group-hover:text-gray-700 text-sm">
            Start a new AI-powered mock interview
          </p>
        </div>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className='max-w-2xl'>
          <DialogHeader>
            <DialogTitle className='text-2xl'>Tell us more about your job interview</DialogTitle>
            <DialogDescription>
              Add details about your job position/role, job description, and years of experience
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={onSubmit}>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium mb-2'>Job Role/Job Position</label>
                <Input
                  placeholder='Ex. Full Stack Developer'
                  required
                  onChange={(e) => setJobPosition(e.target.value)}
                />
              </div>

              <div>
                <label className='block text-sm font-medium mb-2'>Job Description/Tech Stack (In Short)</label>
                <Textarea
                  placeholder='Ex. React, Angular, NodeJs, MySQL etc'
                  required
                  onChange={(e) => setJobDesc(e.target.value)}
                />
              </div>

              <div>
                <label className='block text-sm font-medium mb-2'>Years of Experience</label>
                <Input
                  placeholder='Ex. 5'
                  type='number'
                  max='50'
                  required
                  onChange={(e) => setJobExperience(e.target.value)}
                />
              </div>
            </div>

            <div className='flex gap-5 justify-end mt-6'>
              <Button type='button' variant='ghost' onClick={() => setOpenDialog(false)}>
                Cancel
              </Button>
              <Button type='submit' disabled={loading}>
                {loading ? (
                  <>
                    <LoaderCircle className='animate-spin mr-2' /> Generating from AI
                  </>
                ) : (
                  'Start Interview'
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewInterview;
