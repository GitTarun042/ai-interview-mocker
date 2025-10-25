import React from 'react';
import { CheckCircle2 } from 'lucide-react';

function HowItWorks() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        How It Works
      </h1>
      <p className="text-gray-600 text-lg mb-10">
        Get started with AI Interview Mocker in 4 simple steps
      </p>

      <div className="space-y-8">
        <StepCard
          number="1"
          title="Create Your Profile"
          description="Tell us about your target job role, required tech stack, and years of experience."
          icon="👤"
        />
        
        <StepCard
          number="2"
          title="AI Generates Questions"
          description="Our advanced AI creates personalized interview questions tailored to your specific needs and experience level."
          icon="🤖"
        />
        
        <StepCard
          number="3"
          title="Practice with Webcam"
          description="Answer questions while your webcam is on to simulate real interview conditions and build confidence."
          icon="🎥"
        />
        
        <StepCard
          number="4"
          title="Get Detailed Feedback"
          description="Review your answers, compare with ideal responses, and receive AI-powered feedback to improve."
          icon="📊"
        />
      </div>

      <div className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-4">Key Features</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Feature text="AI-powered question generation" />
          <Feature text="Webcam interview simulation" />
          <Feature text="Detailed performance feedback" />
          <Feature text="Progress tracking" />
          <Feature text="Multiple interview attempts" />
          <Feature text="Customizable difficulty levels" />
        </div>
      </div>
    </div>
  );
}

function StepCard({ number, title, description, icon }) {
  return (
    <div className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="shrink-0 w-16 h-16 bg-linear-to-br from-blue-600 to-purple-600 text-white rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg">
        {number}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{icon}</span>
          <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function Feature({ text }) {
  return (
    <div className="flex items-center gap-2">
      <CheckCircle2 className="w-5 h-5 text-green-600" />
      <span className="text-gray-700">{text}</span>
    </div>
  );
}

export default HowItWorks;
