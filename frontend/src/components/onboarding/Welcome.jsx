import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const Welcome = ({ onNext }) => {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-6">
          <span className="text-4xl">💰</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Financial Coach
        </h1>
        <p className="text-xl text-gray-600">
          Your AI-powered personal finance assistant
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 my-12">
        <div className="text-center">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🤖</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Insights</h3>
          <p className="text-sm text-gray-600">
            Get personalized financial recommendations from our multi-agent AI system
          </p>
        </div>

        <div className="text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📊</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Smart Analytics</h3>
          <p className="text-sm text-gray-600">
            Track spending patterns and identify areas for improvement
          </p>
        </div>

        <div className="text-center">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎯</span>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Goal Tracking</h3>
          <p className="text-sm text-gray-600">
            Set and achieve your financial goals with proactive guidance
          </p>
        </div>
      </div>

      <Button size="lg" onClick={onNext} className="gap-2">
        Get Started
        <ArrowRight className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default Welcome;
