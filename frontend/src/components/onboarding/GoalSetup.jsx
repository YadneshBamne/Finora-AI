import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import Card from '../common/Card';
import { GOAL_CATEGORIES } from '../../utils/constants';

const GoalSetup = ({ onNext, onSkip }) => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState({
    title: '',
    target_amount: '',
    category: 'savings',
  });

  const handleAddGoal = () => {
    if (newGoal.title && newGoal.target_amount) {
      setGoals([...goals, { ...newGoal, target_amount: parseFloat(newGoal.target_amount) }]);
      setNewGoal({ title: '', target_amount: '', category: 'savings' });
    }
  };

  const handleRemoveGoal = (index) => {
    setGoals(goals.filter((_, i) => i !== index));
  };

  const handleContinue = () => {
    onNext(goals);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Set Your Financial Goals</h2>
        <p className="text-gray-600">
          What do you want to achieve? Add one or more goals to get started.
        </p>
      </div>

      {/* Add Goal Form */}
      <Card className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Add a Goal</h3>
        <div className="space-y-4">
          <Input
            label="Goal Name"
            placeholder="e.g., Emergency Fund, Vacation, Debt Payoff"
            value={newGoal.title}
            onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
          />

          <Input
            label="Target Amount"
            type="number"
            placeholder="5000"
            value={newGoal.target_amount}
            onChange={(e) => setNewGoal({ ...newGoal, target_amount: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 gap-3">
              {GOAL_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setNewGoal({ ...newGoal, category: cat.value })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    newGoal.category === cat.value
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl mb-1 block">{cat.icon}</span>
                  <span className="text-sm font-medium">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleAddGoal} className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Add Goal
          </Button>
        </div>
      </Card>

      {/* Goals List */}
      {goals.length > 0 && (
        <Card className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Your Goals ({goals.length})</h3>
          <div className="space-y-3">
            {goals.map((goal, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {GOAL_CATEGORIES.find((c) => c.value === goal.category)?.icon}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{goal.title}</p>
                    <p className="text-sm text-gray-600">
                      Target: ${goal.target_amount.toLocaleString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveGoal(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="ghost" onClick={onSkip} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={handleContinue} disabled={goals.length === 0} className="flex-1">
          Continue
        </Button>
      </div>
    </div>
  );
};

export default GoalSetup;
