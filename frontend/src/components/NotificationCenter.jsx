import { useEffect, useState } from 'react';
import './NotificationCenter.css';

function NotificationCenter() {
  const [notifications, setNotifications] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [notificationType, setNotificationType] = useState('info');
  const [unreadCount, setUnreadCount] = useState(0);

  const API_URL = 'http://localhost:4000/api/notifications';

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const count = notifications.filter(n => !n.read).length;
    setUnreadCount(count);
  }, [notifications]);

  const fetchNotifications = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const addNotification = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: newMessage,
          type: notificationType
        })
      });
      await response.json();
      setNewMessage('');
      fetchNotifications();
    } catch (error) {
      console.error('Failed to create notification:', error);
    }
  };

  const markAsRead = async (id) => {
    try {
      await fetch(`${API_URL}/${id}/read`, { method: 'PUT' });
      fetchNotifications();
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const deleteNotification = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchNotifications();
    } catch (error) {
      console.error('Failed to delete notification:', error);
    }
  };

  const clearAll = async () => {
    try {
      await fetch(API_URL, { method: 'DELETE' });
      fetchNotifications();
    } catch (error) {
      console.error('Failed to clear notifications:', error);
    }
  };

  return (
    <div className="notification-container">
      <div className="notification-form">
        <h2>Notification Center</h2>
        <form onSubmit={addNotification}>
          <div className="form-group">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Enter notification message..."
              className="input-field"
            />
            <select
              value={notificationType}
              onChange={(e) => setNotificationType(e.target.value)}
              className="select-field"
            >
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
            <button type="submit" className="btn btn-primary">
              Add Notification
            </button>
          </div>
        </form>
      </div>

      <div className="notifications-list">
        <div className="list-header">
          <h3>
            Notifications {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </h3>
          {notifications.length > 0 && (
            <button onClick={clearAll} className="btn btn-secondary">
              Clear All
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <p className="empty-message">No notifications yet</p>
        ) : (
          <ul className="notif-list">
            {notifications.map((notif) => (
              <li key={notif.id} className={`notif-item notif-${notif.type} ${notif.read ? 'read' : 'unread'}`}>
                <div className="notif-content">
                  <div className="notif-message">{notif.message}</div>
                  <div className="notif-meta">
                    <span className="notif-type">{notif.type}</span>
                    <span className="notif-time">
                      {new Date(notif.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
                <div className="notif-actions">
                  {!notif.read && (
                    <button
                      onClick={() => markAsRead(notif.id)}
                      className="btn btn-small"
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notif.id)}
                    className="btn btn-small btn-danger"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default NotificationCenter;
