import React, { useState, useEffect } from 'react';
import { Brain, AlertTriangle, TrendingUp, Lightbulb, Sparkles, Loader2 } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import { Link } from 'react-router-dom';

const getInsightIcon = (type) => {
  const icons = {
    risk: AlertTriangle,
    opportunity: TrendingUp,
    tip: Lightbulb,
    alert: AlertTriangle,
    summary: Brain,
    trend: TrendingUp,
  };
  return icons[type] || Lightbulb;
};

const getInsightColor = (priority) => {
  const colors = {
    high: 'bg-red-50 border-red-200 text-red-700',
    medium: 'bg-orange-50 border-orange-200 text-orange-700',
    low: 'bg-blue-50 border-blue-200 text-blue-700',
  };
  return colors[priority] || colors.low;
};

const AIInsightsPanel = ({ insights, onGenerateInsights, generatingInsights, hasTransactions }) => {
  const topInsights = insights?.slice(0, 3) || [];
  const highPriorityCount = insights?.filter(i => i.priority === 'high').length || 0;
  const [analysisStage, setAnalysisStage] = useState('');

  useEffect(() => {
    if (generatingInsights) {
      const stages = [
        '🔍 Fetching financial data...',
        '📊 Calculating metrics...',
        '🤖 Running Gemini AI analysis...',
        '💡 Generating insights...',
        '💾 Saving results...',
      ];
      
      let index = 0;
      const interval = setInterval(() => {
        setAnalysisStage(stages[index]);
        index = (index + 1) % stages.length;
      }, 1500);
      
      return () => clearInterval(interval);
    } else {
      setAnalysisStage('');
    }
  }, [generatingInsights]);

  return (
    <Card className="border-2 border-blue-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
            {generatingInsights ? (
              <Loader2 className="h-6 w-6 text-white animate-spin" />
            ) : (
              <Brain className="h-6 w-6 text-white" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">AI Financial Insights</h3>
            {generatingInsights ? (
              <p className="text-sm text-blue-600 font-medium animate-pulse">
                {analysisStage}
              </p>
            ) : (
              <p className="text-sm text-gray-600">
                {insights?.length || 0} insights • {highPriorityCount} high priority
              </p>
            )}
          </div>
        </div>
        {insights && insights.length > 3 && (
          <Link to="/insights">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        )}
      </div>

      {/* Loading State */}
      {generatingInsights && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 animate-pulse">
            <Brain className="h-8 w-8 text-blue-600 animate-bounce" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">AI Analysis in Progress</h4>
          <p className="text-sm text-gray-600 mb-4">
            LangGraph + Gemini analyzing your finances...
          </p>
          <div className="max-w-xs mx-auto">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }} />
            </div>
          </div>
        </div>
      )}

      {/* Empty State - No Data */}
      {!generatingInsights && !hasTransactions && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
            <Sparkles className="h-8 w-8 text-gray-400" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">No Financial Data Yet</h4>
          <p className="text-sm text-gray-600 mb-4">
            Connect your bank account or add transactions to unlock AI-powered insights
          </p>
        </div>
      )}

      {/* No Insights Generated Yet */}
      {!generatingInsights && hasTransactions && (!insights || insights.length === 0) && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Brain className="h-8 w-8 text-blue-600" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Ready for AI Analysis</h4>
          <p className="text-sm text-gray-600 mb-4">
            Click below to run our LangGraph multi-agent AI system powered by Gemini
          </p>
          <Button onClick={onGenerateInsights} className="gap-2">
            <Sparkles className="h-4 w-4" />
            Run AI Analysis
          </Button>
        </div>
      )}

      {/* Show Insights */}
      {!generatingInsights && topInsights.length > 0 && (
        <div className="space-y-4">
          {topInsights.map((insight, idx) => {
            const Icon = getInsightIcon(insight.insight_type);
            const colorClass = getInsightColor(insight.priority);
            
            return (
              <div
                key={insight.id || idx}
                className={`p-4 rounded-lg border-2 ${colorClass} transition-all hover:shadow-md`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{insight.title}</h4>
                      {insight.priority === 'high' && (
                        <span className="px-2 py-0.5 bg-red-600 text-white text-xs rounded-full font-medium">
                          High Priority
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Refresh Button */}
          <div className="pt-4 border-t flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Last updated: {new Date().toLocaleTimeString()}
            </p>
            <Button variant="ghost" size="sm" onClick={onGenerateInsights}>
              Refresh Analysis
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

export default AIInsightsPanel;
