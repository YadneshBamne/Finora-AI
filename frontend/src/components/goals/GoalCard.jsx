import React from 'react';
import { Target, TrendingUp, Calendar, Edit, Trash2 } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import { formatCurrency, formatDate } from '../../utils/formatters';

const GoalCard = ({ goal, onAddAmount, onEdit, onDelete }) => {
  const progress = goal.progress_percentage || 0;
  const remaining = goal.target_amount - goal.current_amount;

  return (
    <Card className="relative overflow-hidden">
      {/* Progress Background */}
      <div
        className="absolute top-0 left-0 h-1 bg-primary-500 transition-all duration-500"
        style={{ width: `${Math.min(progress, 100)}%` }}
      />

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-primary-100 rounded-lg">
            <Target className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{goal.title}</h3>
            <p className="text-sm text-gray-600 capitalize">{goal.category}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(goal)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(goal.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold text-gray-900">{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-linear-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-600 mb-1">Current</p>
          <p className="text-lg font-bold text-gray-900">
            {formatCurrency(goal.current_amount)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 mb-1">Target</p>
          <p className="text-lg font-bold text-gray-900">
            {formatCurrency(goal.target_amount)}
          </p>
        </div>
      </div>

      {/* Deadline */}
      {goal.deadline && (
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <Calendar className="h-4 w-4" />
          <span>Due: {formatDate(goal.deadline)}</span>
        </div>
      )}

      {/* Remaining */}
      {!goal.completed && (
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Remaining</span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(remaining)}
            </span>
          </div>
        </div>
      )}

      {/* Actions */}
      {goal.completed ? (
        <div className="flex items-center justify-center gap-2 py-2 bg-green-50 rounded-lg">
          <TrendingUp className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-700">Goal Completed! 🎉</span>
        </div>
      ) : (
        <Button onClick={() => onAddAmount(goal)} className="w-full">
          Add Money
        </Button>
      )}
    </Card>
  );
};

export default GoalCard;
