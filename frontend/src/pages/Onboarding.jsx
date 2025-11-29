import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Welcome from '../components/onboarding/Welcome';
import GoalSetup from '../components/onboarding/GoalSetup';
import PlaidConnect from '../components/onboarding/PlaidConnect';
import { goalService } from '../services/goalService';

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const handleGoalsSubmit = async (goals) => {
    try {
      for (const goal of goals) {
        await goalService.createGoal(goal);
      }
      setStep(2);
    } catch (error) {
      console.error('Error creating goals:', error);
      setStep(2); // Continue anyway
    }
  };

  const handleComplete = () => {
    navigate('/dashboard');
  };

  const steps = [
    <Welcome key="welcome" onNext={() => setStep(1)} />,
    <GoalSetup
      key="goals"
      onNext={handleGoalsSubmit}
      onSkip={() => setStep(2)}
    />,
    <PlaidConnect
      key="plaid"
      onComplete={handleComplete}
      onSkip={handleComplete}
    />,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-6 py-12">
        {/* Progress Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-2">
            {['Welcome', 'Goals', 'Connect'].map((label, index) => (
              <span
                key={label}
                className={`text-sm font-medium ${
                  index <= step ? 'text-primary-600' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step + 1) / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Current Step */}
        <div>{steps[step]}</div>
      </div>
    </div>
  );
};

export default Onboarding;
