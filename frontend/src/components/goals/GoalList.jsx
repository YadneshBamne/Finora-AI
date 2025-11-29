import React from 'react';
import GoalCard from './GoalCard';

const GoalList = ({ goals, onAddAmount, onEdit, onDelete }) => {
  if (!goals || goals.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <span className="text-4xl">🎯</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Goals Yet</h3>
        <p className="text-gray-600">Start by creating your first financial goal!</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onAddAmount={onAddAmount}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default GoalList;
