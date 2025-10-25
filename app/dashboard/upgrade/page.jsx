import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, Zap, Crown, Sparkles } from 'lucide-react';

function Upgrade() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Upgrade Your Interview Skills
        </h1>
        <p className="text-gray-600 text-xl max-w-2xl mx-auto">
          Choose the perfect plan to accelerate your interview preparation journey
        </p>
      </div>

      {/* Pricing Cards with Hover Effects */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <PricingCard
          name="Free"
          price="$0"
          description="Perfect for getting started"
          icon={<Zap className="w-6 h-6" />}
          features={[
            '5 Interviews per month',
            'Basic AI feedback',
            'Standard questions',
            'Email support'
          ]}
          current={true}
        />
        
        <PricingCard
          name="Pro"
          price="$19"
          description="Best for serious learners"
          icon={<Crown className="w-6 h-6" />}
          features={[
            'Unlimited Interviews',
            'Advanced AI feedback',
            'Custom questions',
            'Priority support',
            'Progress analytics',
            'Video recordings',
            'Resume review',
            'Mock interview scheduling'
          ]}
          highlighted={true}
        />
        
        <PricingCard
          name="Enterprise"
          price="$49"
          description="For teams and organizations"
          icon={<Sparkles className="w-6 h-6" />}
          features={[
            'Everything in Pro',
            'Team management',
            'Custom branding',
            'API access',
            'Dedicated support',
            'Custom integrations',
            'Advanced analytics',
            'SSO & Security'
          ]}
        />
      </div>

      {/* CTA Section */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Level Up?</h2>
        <p className="text-xl mb-8 text-blue-100">
          Join thousands of successful candidates who improved their interview skills
        </p>
        <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-6 text-lg">
          Start Your Free Trial
        </Button>
      </div>
    </div>
  );
}

// Enhanced Pricing Card with Hover Effects
function PricingCard({ name, price, description, icon, features, highlighted, current }) {
  return (
    <div className={`relative rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
      highlighted 
        ? 'border-2 border-blue-500 bg-linear-to-b from-blue-50 to-purple-50 shadow-2xl transform scale-105' 
        : 'border-2 border-gray-200 bg-white shadow-lg hover:shadow-2xl hover:border-blue-300'
    }`}>
      {/* Popular Badge */}
      {highlighted && (
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            <Crown className="w-4 h-4" />
            Most Popular
          </span>
        </div>
      )}
      
      {/* Icon */}
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
        highlighted 
          ? 'bg-linear-to-br from-blue-600 to-purple-600 text-white' 
          : 'bg-gray-100 text-gray-600'
      }`}>
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      
      {/* Price */}
      <div className="mb-6">
        <span className="text-5xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {price}
        </span>
        <span className="text-gray-600 text-lg">/month</span>
      </div>

      {/* Features List */}
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className={`w-5 h-5 shrink-0 mt-0.5 ${
              highlighted ? 'text-blue-600' : 'text-green-600'
            }`} />
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Button 
        className={`w-full py-6 text-lg font-bold transition-all duration-300 ${
          highlighted 
            ? 'bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl' 
            : current
            ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            : 'bg-white border-2 border-gray-300 hover:border-blue-600 text-gray-800 hover:text-blue-600'
        }`}
        variant={current ? 'outline' : 'default'}
      >
        {current ? 'Current Plan' : highlighted ? 'Upgrade to Pro' : 'Get Started'}
      </Button>
    </div>
  );
}

export default Upgrade;
