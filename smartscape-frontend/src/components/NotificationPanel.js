import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { useTheme } from '../context/ThemeContext';

const NotificationPanel = ({ isOpen, onClose }) => {
  const { 
    notifications, 
    unreadCount, 
    removeNotification, 
    markAsRead, 
    clearAllNotifications,
    sendSMS,
    smsHistory
  } = useNotification();
  
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('notifications');
  const [smsForm, setSmsForm] = useState({ phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSendSMS = async (e) => {
    e.preventDefault();
    if (!smsForm.phone || !smsForm.message) return;
    
    setSending(true);
    try {
      await sendSMS(smsForm.phone, smsForm.message);
      setSmsForm({ phone: '', message: '' });
    } catch (error) {
      console.error('Failed to send SMS:', error);
    } finally {
      setSending(false);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '🔔';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'error': return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case 'warning': return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'info': return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      default: return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-slate-900 shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Notifications & SMS
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              ✕
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('notifications')}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                activeTab === 'notifications'
                  ? 'text-emerald-600 dark:text-emerald-400 border-b-2 border-emerald-600'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Notifications {unreadCount > 0 && (
                <span className="ml-2 px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('sms')}
              className={`flex-1 px-4 py-3 text-sm font-medium ${
                activeTab === 'sms'
                  ? 'text-emerald-600 dark:text-emerald-400 border-b-2 border-emerald-600'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              SMS
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'notifications' && (
              <div className="p-4">
                {notifications.length === 0 ? (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No notifications
                  </p>
                ) : (
                  <>
                    <div className="flex justify-end mb-4">
                      <button
                        onClick={clearAllNotifications}
                        className="text-sm text-red-600 dark:text-red-400 hover:underline"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="space-y-3">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 rounded-lg border ${getNotificationColor(notification.type)} ${
                            !notification.read ? 'ring-2 ring-emerald-500' : ''
                          }`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex items-start gap-3">
                            <span className="text-xl">
                              {getNotificationIcon(notification.type)}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900 dark:text-white">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(notification.timestamp).toLocaleTimeString()}
                              </p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeNotification(notification.id);
                              }}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'sms' && (
              <div className="p-4">
                {/* SMS Form */}
                <form onSubmit={handleSendSMS} className="mb-6">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={smsForm.phone}
                      onChange={(e) => setSmsForm({ ...smsForm, phone: e.target.value })}
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Message
                    </label>
                    <textarea
                      value={smsForm.message}
                      onChange={(e) => setSmsForm({ ...smsForm, message: e.target.value })}
                      placeholder="Type your message..."
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending || !smsForm.phone || !smsForm.message}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition"
                  >
                    {sending ? 'Sending...' : 'Send SMS'}
                  </button>
                </form>

                {/* SMS History */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    SMS History
                  </h3>
                  {smsHistory.length === 0 ? (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      No SMS sent yet
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {smsHistory.slice().reverse().map((sms) => (
                        <div
                          key={sms.id}
                          className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {sms.phoneNumber}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {sms.message}
                              </p>
                            </div>
                            <span className="text-xs text-green-500">✓ Sent</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(sms.timestamp).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
