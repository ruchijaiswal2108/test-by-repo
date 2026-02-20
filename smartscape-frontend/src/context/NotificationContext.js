import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [smsHistory, setSmsHistory] = useState([]);

  // Add a new notification
  const addNotification = useCallback((message, type = 'info', duration = 5000) => {
    const id = Date.now();
    const notification = {
      id,
      message,
      type, // 'success', 'error', 'warning', 'info'
      timestamp: new Date(),
      read: false
    };

    setNotifications(prev => [...prev, notification]);

    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }

    return id;
  }, []);

  // Remove a notification
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Mark notification as read
  const markAsRead = useCallback((id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  // Clear all notifications
  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Get unread count
  const unreadCount = notifications.filter(n => !n.read).length;

  // SMS functions (simulated - would need backend integration for real SMS)
  const sendSMS = useCallback(async (phoneNumber, message) => {
    // Simulate SMS sending
    const smsRecord = {
      id: Date.now(),
      phoneNumber,
      message,
      status: 'sent',
      timestamp: new Date()
    };

    setSmsHistory(prev => [...prev, smsRecord]);
    
    // Add notification
    addNotification(`SMS sent to ${phoneNumber}`, 'success');

    return smsRecord;
  }, [addNotification]);

  // Send SMS to multiple recipients
  const broadcastSMS = useCallback(async (phoneNumbers, message) => {
    const results = await Promise.all(
      phoneNumbers.map(phone => sendSMS(phone, message))
    );
    return results;
  }, [sendSMS]);

  const value = {
    notifications,
    smsHistory,
    unreadCount,
    addNotification,
    removeNotification,
    markAsRead,
    clearAllNotifications,
    sendSMS,
    broadcastSMS
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationContext;
