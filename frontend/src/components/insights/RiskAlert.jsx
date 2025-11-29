import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Card from '../common/Card';

const RiskAlert = ({ risks }) => {
  if (!risks || risks.length === 0) return null;

  return (
    <Card className="bg-red-50 border-red-200">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-red-100 rounded-lg">
          <AlertTriangle className="h-5 w-5 text-red-600" />
        </div>
        <div>
          <h3 className="font-semibold text-red-900 mb-2">
            ⚠️ Budget Alerts ({risks.length})
          </h3>
          <div className="space-y-2">
            {risks.map((risk, index) => (
              <div key={index} className="text-sm text-red-800">
                <span className="font-medium">{risk.category}:</span> {risk.percentage.toFixed(0)}% 
                of budget used (${risk.spent.toFixed(2)} / ${risk.budget})
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RiskAlert;
