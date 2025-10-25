"use client";

import React, { useState } from 'react';
import { Search, Filter, BookmarkPlus, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

function Questions() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const categories = ['All', 'React', 'Next.js', 'AI/ML', 'TypeScript', 'Node.js', 'System Design'];

  const questions = [
    {
      id: 1,
      category: 'React',
      difficulty: 'Medium',
      question: 'Explain React Server Components and their benefits over traditional Client Components.',
      tags: ['React 19', 'Server Components', 'Performance'],
      answer: 'React Server Components (RSC) are components that render exclusively on the server. Benefits include: 1) Zero JavaScript bundle sent to client, improving load times. 2) Direct access to backend resources (databases, file systems) without API routes. 3) Better SEO as content is rendered on server. 4) Automatic code splitting. 5) Reduced client-side complexity. They work alongside Client Components, which handle interactivity.'
    },
    {
      id: 2,
      category: 'Next.js',
      difficulty: 'Hard',
      question: 'How does Next.js 15 App Router handle streaming and Suspense boundaries?',
      tags: ['Next.js 15', 'Streaming', 'Suspense'],
      answer: 'Next.js 15 App Router uses React 18\'s Suspense for streaming server-rendered content. When a component is wrapped in Suspense, the server sends HTML progressively: 1) Initial shell renders immediately. 2) Async components stream as they resolve. 3) Each Suspense boundary can show fallback UI while loading. 4) Reduces Time to First Byte (TTFB). 5) Improves perceived performance. Use <Suspense fallback={<Loading />}> to define loading boundaries.'
    },
    {
      id: 3,
      category: 'AI/ML',
      difficulty: 'Medium',
      question: 'What are the key differences between GPT-4 and GPT-4 Turbo models?',
      tags: ['LLM', 'OpenAI', 'AI'],
      answer: 'GPT-4 Turbo improvements: 1) Larger context window (128K tokens vs 8K/32K in GPT-4). 2) More cost-effective (cheaper per token). 3) Faster response times. 4) Updated knowledge cutoff (more recent training data). 5) Better instruction following. 6) JSON mode for structured outputs. 7) Function calling improvements. 8) Parallel function calling support. GPT-4 Turbo is optimized for production applications requiring speed and cost efficiency.'
    },
    {
      id: 4,
      category: 'TypeScript',
      difficulty: 'Medium',
      question: 'Explain TypeScript 5.4 key features including decorators.',
      tags: ['TypeScript 5.4', 'Decorators', 'Modern TypeScript'],
      answer: 'TypeScript 5.4 introduced: 1) Stage 3 Decorators - standardized decorators matching ECMAScript proposal. 2) NoInfer utility type - prevents TypeScript from inferring types in specific positions. 3) Improved type narrowing with closures. 4) Performance improvements for --build mode. 5) Better error messages. Decorators now use @decorator syntax and can modify classes, methods, and properties at declaration time with metadata.'
    },
    {
      id: 5,
      category: 'React',
      difficulty: 'Easy',
      question: 'What is the new `use` hook in React 19 and when would you use it?',
      tags: ['React 19', 'Hooks', 'Async'],
      answer: 'The `use` hook in React 19 allows you to read values from Promises and Context within components. Unlike other hooks, it can be called conditionally and in loops. Use cases: 1) Fetch data inside components without useEffect. 2) Conditionally read context. 3) Handle async operations in render logic. Example: const data = use(fetchPromise). It suspends the component until the promise resolves, integrating with Suspense boundaries.'
    },
    {
      id: 6,
      category: 'AI/ML',
      difficulty: 'Hard',
      question: 'Describe Retrieval-Augmented Generation (RAG) and its practical applications.',
      tags: ['RAG', 'Vector Database', 'LLM'],
      answer: 'RAG combines retrieval systems with LLMs. Process: 1) User query is embedded into vectors. 2) Relevant documents retrieved from vector database (e.g., Pinecone, Weaviate). 3) Retrieved content is injected into LLM prompt as context. 4) LLM generates response based on retrieved data. Benefits: Up-to-date information, reduced hallucinations, domain-specific knowledge. Applications: Customer support bots, documentation assistants, knowledge bases, legal research tools.'
    },
    {
      id: 7,
      category: 'Next.js',
      difficulty: 'Medium',
      question: 'How do Server Actions work in Next.js and what are their security considerations?',
      tags: ['Server Actions', 'Security', 'Next.js 14+'],
      answer: 'Server Actions are asynchronous server functions callable from Client Components. Created with "use server" directive. Security: 1) All actions run on server, hiding implementation. 2) Validate all inputs server-side. 3) Use authentication/authorization checks. 4) Encrypt sensitive data. 5) Rate limit requests. 6) CSRF protection built-in via POST. 7) Never expose secrets. Benefits: Simplified data mutations, progressive enhancement, no API routes needed.'
    },
    {
      id: 8,
      category: 'Node.js',
      difficulty: 'Medium',
      question: 'What are the performance improvements in Node.js 21?',
      tags: ['Node.js 21', 'Performance', 'JavaScript'],
      answer: 'Node.js 21 improvements: 1) V8 JavaScript engine 11.8 - faster execution. 2) Stable fetch API (no flag needed). 3) Built-in WebSocket support. 4) Improved test runner with code coverage. 5) Better ESM and CommonJS interoperability. 6) Faster startup times. 7) Enhanced diagnostic reports. 8) Experimental permission model. 9) Single executable applications support. 10) Performance optimizations for streams and buffers.'
    },
    {
      id: 9,
      category: 'System Design',
      difficulty: 'Hard',
      question: 'Design a real-time collaborative editing system like Google Docs.',
      tags: ['WebSocket', 'CRDT', 'Distributed Systems'],
      answer: 'Architecture: 1) Use WebSocket for real-time bidirectional communication. 2) Implement Operational Transformation (OT) or CRDTs for conflict resolution. 3) Use event sourcing to track all changes. 4) Redis for presence (who\'s online) and temporary storage. 5) PostgreSQL for persistence. 6) Load balancer for horizontal scaling. 7) Implement leader election for consistency. 8) Cursor position broadcast. 9) Undo/redo stack per user. 10) Implement locks for critical sections.'
    },
    {
      id: 10,
      category: 'System Design',
      difficulty: 'Hard',
      question: 'Design a URL shortener service with high availability and low latency.',
      tags: ['Distributed Systems', 'Caching', 'Design'],
      answer: 'Design: 1) Use base62 encoding for short URLs. 2) Generate IDs using distributed ID generator (Snowflake). 3) Cache popular URLs in Redis/Memcached. 4) Use CDN for geographic distribution. 5) Database sharding by hash of short URL. 6) Write to master DB, read from replicas. 7) Rate limiting per user/IP. 8) Analytics tracking with message queue (Kafka). 9) Expire old URLs with TTL. 10) Use consistent hashing for cache distribution. Handle 10K+ requests/sec.'
    }
  ];

  const filteredQuestions = selectedCategory === 'All' 
    ? questions 
    : questions.filter(q => q.category === selectedCategory);

  const toggleAnswer = (id) => {
    setExpandedQuestion(expandedQuestion === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-3 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Interview Questions Library
        </h1>
        <p className="text-gray-600 text-lg">
          Browse {questions.length} curated interview questions from latest technologies
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input 
              placeholder="Search questions..." 
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex gap-3 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Questions" value={questions.length} icon="📝" />
        <StatCard label="Categories" value={categories.length - 1} icon="🗂️" />
        <StatCard label="Bookmarked" value="0" icon="⭐" />
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => (
          <QuestionCard 
            key={q.id} 
            question={q} 
            isExpanded={expandedQuestion === q.id}
            onToggle={() => toggleAnswer(q.id)}
          />
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border">
          <p className="text-gray-600">No questions found in this category</p>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-white rounded-xl p-4 border shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}

function QuestionCard({ question, isExpanded, onToggle }) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-700 border-green-200',
    Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Hard: 'bg-red-100 text-red-700 border-red-200'
  };

  return (
    <div className="bg-white rounded-xl p-6 border shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`text-xs px-3 py-1 rounded-full font-medium border ${difficultyColors[question.difficulty]}`}>
              {question.difficulty}
            </span>
            <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium">
              {question.category}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            {question.question}
          </h3>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <BookmarkPlus className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {question.tags.map((tag, index) => (
          <span 
            key={index}
            className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Answer Section */}
      {isExpanded && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">✓ Answer:</h4>
          <p className="text-gray-700 leading-relaxed">{question.answer}</p>
        </div>
      )}

      <div className="flex items-center justify-end pt-3 border-t mt-4">
        <Button 
          size="sm" 
          variant="ghost" 
          className="gap-2"
          onClick={onToggle}
        >
          {isExpanded ? (
            <>
              Hide Answer
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              View Answer
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export default Questions;
