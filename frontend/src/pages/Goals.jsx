import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import Button from '../components/common/Button';
import GoalList from '../components/goals/GoalList';
import CreateGoal from '../components/goals/CreateGoal';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import Loader from '../components/common/Loader';
import { goalService } from '../services/goalService';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [addAmountGoal, setAddAmountGoal] = useState(null);
  const [amount, setAmount] = useState('');

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const data = await goalService.getGoals();
      setGoals(data);
    } catch (error) {
      console.error('Error fetching goals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGoal = async (data) => {
    try {
      await goalService.createGoal(data);
      setShowCreateModal(false);
      fetchGoals();
    } catch (error) {
      console.error('Error creating goal:', error);
    }
  };

  const handleEditGoal = async (data) => {
    try {
      await goalService.updateGoal(editingGoal.id, data);
      setEditingGoal(null);
      fetchGoals();
    } catch (error) {
      console.error('Error updating goal:', error);
    }
  };

  const handleAddAmount = async () => {
    try {
      await goalService.addToGoal(addAmountGoal.id, parseFloat(amount));
      setAddAmountGoal(null);
      setAmount('');
      fetchGoals();
    } catch (error) {
      console.error('Error adding to goal:', error);
    }
  };

  const handleDeleteGoal = async (id) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      try {
        await goalService.deleteGoal(id);
        fetchGoals();
      } catch (error) {
        console.error('Error deleting goal:', error);
      }
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Financial Goals</h1>
          <p className="text-gray-600 mt-1">Track and achieve your financial objectives</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Goal
        </Button>
      </div>

      {/* Goals List */}
      <GoalList
        goals={goals}
        onAddAmount={setAddAmountGoal}
        onEdit={setEditingGoal}
        onDelete={handleDeleteGoal}
      />

      {/* Create Modal */}
      <CreateGoal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateGoal}
      />

      {/* Edit Modal */}
      {editingGoal && (
        <CreateGoal
          isOpen={!!editingGoal}
          onClose={() => setEditingGoal(null)}
          onSubmit={handleEditGoal}
          initialData={editingGoal}
        />
      )}

      {/* Add Amount Modal */}
      {addAmountGoal && (
        <Modal
          isOpen={!!addAmountGoal}
          onClose={() => {
            setAddAmountGoal(null);
            setAmount('');
          }}
          title={`Add Money to ${addAmountGoal.title}`}
          footer={
            <>
              <Button
                variant="ghost"
                onClick={() => {
                  setAddAmountGoal(null);
                  setAmount('');
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleAddAmount} disabled={!amount || parseFloat(amount) <= 0}>
                Add ${amount || '0'}
              </Button>
            </>
          }
        >
          <Input
            label="Amount to Add"
            type="number"
            step="0.01"
            placeholder="100.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            autoFocus
          />
        </Modal>
      )}
    </div>
  );
};

export default Goals;
