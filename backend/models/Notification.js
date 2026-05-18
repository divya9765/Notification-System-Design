let notifications = [];
let idCounter = 1;

class Notification {
  static getAll() {
    return notifications;
  }

  static getById(id) {
    return notifications.find(n => n.id === parseInt(id));
  }

  static create(data) {
    if (!data.message) {
      throw new Error('Message is required');
    }

    const notification = {
      id: idCounter++,
      message: data.message,
      type: data.type || 'info', // info, success, error, warning
      read: false,
      createdAt: new Date().toISOString()
    };

    notifications.push(notification);
    return notification;
  }

  static markAsRead(id) {
    const notification = this.getById(id);
    if (notification) {
      notification.read = true;
      return notification;
    }
    return null;
  }

  static delete(id) {
    const index = notifications.findIndex(n => n.id === parseInt(id));
    if (index !== -1) {
      notifications.splice(index, 1);
      return true;
    }
    return false;
  }

  static clearAll() {
    notifications = [];
    idCounter = 1;
  }
}

export default Notification;
