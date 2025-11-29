import React, { useState, useEffect } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import InsightCard from '../components/insights/InsightCard';
import Loader from '../components/common/Loader';
import { insightService } from '../services/insightService';
import useStore from '../store/useStore';

const Insights = () => {
  const { insights, setInsights } = useStore();
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      setLoading(true);
      const data = await insightService.getInsights();
      setInsights(data);
    } catch (error) {
      console.error('Error fetching insights:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInsights = async () => {
    try {
      setGenerating(true);
      await insightService.generateInsights();
      await fetchInsights();
    } catch (error) {
      console.error('Error generating insights:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await insightService.markAsRead(id);
      fetchInsights();
    } catch (error) {
      console.error('Error marking insight as read:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await insightService.deleteInsight(id);
      fetchInsights();
    } catch (error) {
      console.error('Error deleting insight:', error);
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
          <h1 className="text-3xl font-bold text-gray-900">AI Insights</h1>
          <p className="text-gray-600 mt-1">
            Personalized recommendations from your financial coach
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={fetchInsights}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={handleGenerateInsights} loading={generating} className="gap-2">
            <Sparkles className="h-4 w-4" />
            Generate New Insights
          </Button>
        </div>
      </div>

      {/* Insights List */}
      {insights.length > 0 ? (
        <div className="space-y-4">
          {insights.map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              onMarkRead={handleMarkRead}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
            <Sparkles className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Insights Yet</h3>
          <p className="text-gray-600 mb-4">
            Generate AI-powered insights based on your financial data
          </p>
          <Button onClick={handleGenerateInsights} loading={generating}>
            Generate Insights
          </Button>
        </div>
      )}
    </div>
  );
};

export default Insights;
