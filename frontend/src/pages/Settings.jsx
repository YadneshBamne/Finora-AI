import React from 'react';
import { User, Bell, Shield, CreditCard } from 'lucide-react';
import Card from '../components/common/Card';
import useStore from '../store/useStore';

const Settings = () => {
  const user = useStore((state) => state.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Profile */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary-100 rounded-lg">
              <User className="h-5 w-5 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Profile</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-medium text-gray-900">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-gray-900">{user?.email}</p>
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Bell className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Notifications</h3>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Spending Alerts</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Goal Milestones</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Weekly Summary</span>
              <input type="checkbox" className="rounded" />
            </label>
          </div>
        </Card>

        {/* Security */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Shield className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Security</h3>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p>• Bank-level 256-bit encryption</p>
            <p>• Secure data storage</p>
            <p>• Read-only bank access</p>
          </div>
        </Card>

        {/* Connected Accounts */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CreditCard className="h-5 w-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Connected Accounts</h3>
          </div>
          <p className="text-sm text-gray-600">Manage your linked bank accounts and cards</p>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
