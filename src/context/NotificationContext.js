// context/NotificationContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [user, setUser] = useState(null);

  // بارگذاری اعلان‌ها از localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('airline_user'));
    if (storedUser) {
      setUser(storedUser);
      loadNotifications(storedUser.id);
    }
  }, []);

  const loadNotifications = (userId) => {
    const allNotifications = JSON.parse(localStorage.getItem('airline_notifications') || '[]');
    const userNotifications = allNotifications.filter(n => n.userId === userId);
    setNotifications(userNotifications);
    setUnreadCount(userNotifications.filter(n => !n.isRead).length);
  };

  // افزودن اعلان جدید
  const addNotification = (notification) => {
    const allNotifications = JSON.parse(localStorage.getItem('airline_notifications') || '[]');
    
    const newNotification = {
      id: Date.now(),
      ...notification,
      createdAt: new Date().toISOString(),
      isRead: false
    };
    
    allNotifications.push(newNotification);
    localStorage.setItem('airline_notifications', JSON.stringify(allNotifications));
    
    // اگر کاربر فعلی همان گیرنده است، به‌روزرسانی کن
    if (user && user.id === notification.userId) {
      setNotifications(prev => [newNotification, ...prev]);
      setUnreadCount(prev => prev + 1);
    }
  };

  // علامت‌گذاری به عنوان خوانده شده
  const markAsRead = (notificationId) => {
    const allNotifications = JSON.parse(localStorage.getItem('airline_notifications') || '[]');
    const updated = allNotifications.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    );
    localStorage.setItem('airline_notifications', JSON.stringify(updated));
    
    if (user) {
      const userNotifications = updated.filter(n => n.userId === user.id);
      setNotifications(userNotifications);
      setUnreadCount(userNotifications.filter(n => !n.isRead).length);
    }
  };

  // علامت‌گذاری همه به عنوان خوانده شده
  const markAllAsRead = () => {
    const allNotifications = JSON.parse(localStorage.getItem('airline_notifications') || '[]');
    const updated = allNotifications.map(n => 
      n.userId === user?.id ? { ...n, isRead: true } : n
    );
    localStorage.setItem('airline_notifications', JSON.stringify(updated));
    
    if (user) {
      const userNotifications = updated.filter(n => n.userId === user.id);
      setNotifications(userNotifications);
      setUnreadCount(0);
    }
  };

  // حذف اعلان
  const deleteNotification = (notificationId) => {
    const allNotifications = JSON.parse(localStorage.getItem('airline_notifications') || '[]');
    const updated = allNotifications.filter(n => n.id !== notificationId);
    localStorage.setItem('airline_notifications', JSON.stringify(updated));
    
    if (user) {
      const userNotifications = updated.filter(n => n.userId === user.id);
      setNotifications(userNotifications);
      setUnreadCount(userNotifications.filter(n => !n.isRead).length);
    }
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      loadNotifications
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};