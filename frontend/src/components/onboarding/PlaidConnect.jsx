import React, { useEffect, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';
import Button from '../common/Button';
import Card from '../common/Card';
import { plaidService } from '../../services/plaidService';
import { Building2, CheckCircle } from 'lucide-react';

const PlaidConnect = ({ onComplete, onSkip }) => {
  const [linkToken, setLinkToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const createLinkToken = async () => {
      try {
        console.log('🔗 Creating Plaid link token...');
        const data = await plaidService.createLinkToken();
        console.log('✅ Link token created');
        setLinkToken(data.link_token);
      } catch (err) {
        console.error('❌ Link token error:', err);
        setError('Failed to initialize Plaid. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    createLinkToken();
  }, []);

  const onSuccess = async (publicToken, metadata) => {
    try {
      console.log('✅ Plaid link success:', metadata);
      console.log('🔄 Exchanging public token...');
      
      await plaidService.exchangePublicToken(publicToken);
      
      console.log('✅ Bank connected successfully');
      alert('✅ Bank account connected successfully!');
      
      onComplete();
    } catch (err) {
      console.error('❌ Token exchange error:', err);
      alert('Failed to connect bank account. Please try again.');
    }
  };

  const config = {
    token: linkToken,
    onSuccess,
    onExit: (err, metadata) => {
      if (err) {
        console.error('Plaid exit error:', err);
      }
      console.log('Plaid exit:', metadata);
    },
  };

  const { open, ready } = usePlaidLink(config);

  if (loading) {
    return (
      <Card className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Initializing Plaid...</p>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="text-center py-12">
        <div className="text-red-600 mb-4">❌</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Connection Error</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
          <Button variant="outline" onClick={onSkip}>
            Skip for Now
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <Building2 className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Connect Your Bank Account
        </h2>
        <p className="text-gray-600">
          Securely link your bank to get AI-powered financial insights
        </p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-green-900 mb-1">Bank-level Security</p>
            <p className="text-sm text-green-700">
              Your credentials are encrypted and never stored on our servers
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
          <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-blue-900 mb-1">AI-Powered Insights</p>
            <p className="text-sm text-blue-700">
              Our LangGraph + Gemini AI system analyzes your finances and provides personalized recommendations
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
          <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-purple-900 mb-1">Real-Time Sync</p>
            <p className="text-sm text-purple-700">
              Automatically sync transactions and get updated insights
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={() => open()}
          disabled={!ready}
          className="flex-1"
        >
          Connect with Plaid
        </Button>
        <Button
          variant="outline"
          onClick={onSkip}
        >
          Skip for Now
        </Button>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        Powered by Plaid • Bank-level 256-bit encryption
      </p>
    </Card>
  );
};

export default PlaidConnect;
