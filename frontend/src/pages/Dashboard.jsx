import React, { useState, useEffect } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';
import BalanceCard from '../components/dashboard/BalanceCard';
import ConnectedAccounts from '../components/dashboard/ConnectedAccounts';
import QuickActions from '../components/dashboard/QuickActions';
import AIInsightsPanel from '../components/dashboard/AIInsightsPanel';
import SpendingBreakdown from '../components/dashboard/SpendingBreakdown';
import FinancialHealthScore from '../components/dashboard/FinancialHealthScore';
import PlaidConnect from '../components/onboarding/PlaidConnect';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import useStore from '../store/useStore';
import { transactionService } from '../services/transactionService';
import { insightService } from '../services/insightService';
import { plaidService } from '../services/plaidService';

const Dashboard = () => {
  const { insights, setInsights } = useStore();
  
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState(null);
  const [connectedAccounts, setConnectedAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generatingInsights, setGeneratingInsights] = useState(false);
  const [showConnectBank, setShowConnectBank] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('📊 Fetching dashboard data...');
      
      // Fetch all data in parallel
      const [summaryData, categoryBreakdown, insightsData, accountsRes] = await Promise.all([
        transactionService.getSummary(30).catch(err => {
          console.error('Summary error:', err);
          return { total_spent: 0, total_income: 0, net: 0, transaction_count: 0 };
        }),
        transactionService.getCategoryBreakdown(30).catch(err => {
          console.error('Category error:', err);
          return { categories: {} };
        }),
        insightService.getInsights().catch(err => {
          console.error('Insights error:', err);
          return [];
        }),
        plaidService.getConnectedAccounts().catch(err => {
          console.error('Accounts error:', err);
          return { accounts: [] };
        }),
      ]);

      console.log('✅ Dashboard data fetched:', {
        summary: summaryData,
        categories: Object.keys(categoryBreakdown.categories || {}).length,
        insights: insightsData.length,
        accounts: accountsRes.accounts?.length || 0,
      });

      setSummary(summaryData);
      setCategoryData(categoryBreakdown);
      setInsights(insightsData);
      setConnectedAccounts(accountsRes.accounts || []);
      
    } catch (error) {
      console.error('❌ Dashboard error:', error);
      setError('Failed to load dashboard data. Please try refreshing.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInsights = async () => {
    try {
      setGeneratingInsights(true);
      setError(null);
      
      console.log('🤖 Starting AI analysis...');
      const startTime = Date.now();
      
      // Call the LangGraph + Gemini backend
      const result = await insightService.generateInsights();
      
      const duration = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`✅ AI analysis complete in ${duration}s:`, result);
      
      // Fetch fresh insights
      const insightsData = await insightService.getInsights();
      setInsights(insightsData);
      
      // Show success message
      alert(
        `✅ AI Analysis Complete!\n\n` +
        `Generated ${result.insights_generated} insights in ${duration} seconds.\n\n` +
        `${result.message}`
      );
      
    } catch (error) {
      console.error('❌ AI analysis error:', error);
      const errorMsg = error.response?.data?.detail || error.message || 'Unknown error';
      setError(`AI analysis failed: ${errorMsg}`);
      alert(
        `❌ AI Analysis Failed\n\n` +
        `Error: ${errorMsg}\n\n` +
        `Please check:\n` +
        `• Your account has transactions\n` +
        `• Backend server is running\n` +
        `• Gemini API key is configured`
      );
    } finally {
      setGeneratingInsights(false);
    }
  };

  const handleSyncTransactions = async () => {
    try {
      setError(null);
      console.log('🔄 Syncing transactions...');
      
      const result = await plaidService.syncTransactions();
      console.log('✅ Sync complete:', result);
      
      alert(`✅ Synced ${result.transactions_synced} new transactions!`);
      await fetchDashboardData();
      
    } catch (error) {
      console.error('❌ Sync error:', error);
      const errorMsg = error.response?.data?.detail || 'Failed to sync transactions';
      setError(errorMsg);
      alert(`❌ Sync Failed\n\n${errorMsg}`);
    }
  };

  const handleConnectBankComplete = async () => {
    console.log('✅ Bank connected, refreshing dashboard...');
    setShowConnectBank(false);
    await fetchDashboardData();
  };



  // Check if user has any data
  const hasAccounts = connectedAccounts && connectedAccounts.length > 0;
  const hasTransactions = summary && summary.transaction_count > 0;
  const hasInsights = insights && insights.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-blue-600" />
                Finora - Your Personalized Financial coach
              </h1>
              <p className="text-gray-600 mt-1">
                Powered by LangGraph multi-agent AI system
              </p>
            </div>
            <Button
              onClick={handleGenerateInsights}
              loading={generatingInsights}
              className="gap-2"
              disabled={!hasTransactions}
            >
              <Sparkles className="h-4 w-4" />
              {generatingInsights ? 'Analyzing...' : 'Run AI Analysis'}
            </Button>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-red-900 mb-1">Error</h4>
                <p className="text-sm text-red-700">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-red-600 hover:text-red-800"
              >
                ✕
              </button>
            </div>
          )}

          {/* Onboarding Banner - Show if no accounts */}
          {!hasAccounts && (
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">
                    🚀 Get Started with AI-Powered Financial Insights
                  </h3>
                  <p className="text-blue-50 mb-4">
                    Connect your bank account to unlock personalized AI coaching powered by 
                    our LangGraph multi-agent system and Google Gemini. Get real-time insights, 
                    risk alerts, and actionable recommendations.
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => setShowConnectBank(true)}
                  >
                    Connect Bank Account
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* Left Column - Main Content (2/3) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Financial Health Score */}
              <FinancialHealthScore 
                summary={summary} 
                accounts={connectedAccounts}
                hasInsights={hasInsights}
              />

              {/* Balance Card */}
              {hasTransactions && <BalanceCard summary={summary} />}

              {/* AI Insights Panel - MAIN FEATURE */}
              <AIInsightsPanel
                insights={insights}
                onGenerateInsights={handleGenerateInsights}
                generatingInsights={generatingInsights}
                hasTransactions={hasTransactions}
              />

              {/* Spending Breakdown */}
              {hasTransactions && (
                <SpendingBreakdown 
                  categoryData={categoryData}
                  summary={summary}
                />
              )}
            </div>

            {/* Right Column - Sidebar (1/3) */}
            <div className="space-y-6">
              
              {/* Quick Actions */}
              <QuickActions
                onAddTransaction={() => alert('Add transaction modal - coming soon!')}
                onConnectBank={() => setShowConnectBank(true)}
                onSync={handleSyncTransactions}
                onGenerateInsights={handleGenerateInsights}
                hasAccounts={hasAccounts}
              />

              {/* Connected Accounts */}
              <ConnectedAccounts accounts={connectedAccounts} />
              
            </div>
          </div>

        </div>
      </div>

      {/* Plaid Connect Modal */}
      {showConnectBank && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 z-50 overflow-y-auto">
          <div className="min-h-screen px-4 py-8">
            <div className="max-w-2xl mx-auto">
              <PlaidConnect
                onComplete={handleConnectBankComplete}
                onSkip={() => setShowConnectBank(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
