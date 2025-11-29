import React from 'react';
import { AlertCircle, Lightbulb, TrendingUp, Bell } from 'lucide-react';
import Card from '../common/Card';
import { INSIGHT_TYPES, PRIORITY_COLORS } from '../../utils/constants';
import { formatDate } from '../../utils/formatters';

const InsightCard = ({ insight, onMarkRead, onDelete }) => {
  const getIcon = () => {
    const iconMap = {
      risk: AlertCircle,
      opportunity: TrendingUp,
      tip: Lightbulb,
      alert: Bell,
    };
    const Icon = iconMap[insight.insight_type] || Lightbulb;
    return <Icon className="h-5 w-5" />;
  };

  const priorityClass = PRIORITY_COLORS[insight.priority] || PRIORITY_COLORS.low;

  return (
    <Card className={`border-l-4 ${!insight.read ? 'bg-blue-50' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className={`p-2 rounded-lg ${priorityClass}`}>
            {getIcon()}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{insight.title}</h3>
              {!insight.read && (
                <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
                  New
                </span>
              )}
            </div>
            <p className="text-gray-700 mb-2">{insight.description}</p>
            <p className="text-xs text-gray-500">{formatDate(insight.created_at)}</p>
          </div>
        </div>

        <div className="flex gap-2">
          {!insight.read && (
            <button
              onClick={() => onMarkRead(insight.id)}
              className="text-sm text-primary-600 hover:underline"
            >
              Mark Read
            </button>
          )}
          <button
            onClick={() => onDelete(insight.id)}
            className="text-sm text-red-600 hover:underline"
          >
            Dismiss
          </button>
        </div>
      </div>
    </Card>
  );
};

export default InsightCard;
