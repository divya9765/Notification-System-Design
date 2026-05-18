# Notification System

A simple real-time notification system for the full-stack application.

## Features

- ✅ Create notifications with different types (info, success, warning, error)
- ✅ View all notifications with metadata
- ✅ Mark notifications as read
- ✅ Delete individual notifications
- ✅ Clear all notifications at once
- ✅ Unread notification count badge
- ✅ Auto-refresh notifications every 2 seconds
- ✅ Responsive UI with visual styling

## API Endpoints

### Get all notifications
```
GET /api/notifications
```

### Get single notification
```
GET /api/notifications/:id
```

### Create notification
```
POST /api/notifications
Body: { "message": "string", "type": "info|success|warning|error" }
```

### Mark as read
```
PUT /api/notifications/:id/read
```

### Delete notification
```
DELETE /api/notifications/:id
```

### Clear all
```
DELETE /api/notifications
```

## Notification Types

- **info** - Blue border (general information)
- **success** - Green border (successful operations)
- **warning** - Yellow border (warnings)
- **error** - Red border (errors)

## File Structure

```
backend/
├── models/
│   └── Notification.js       # Notification model with business logic
└── routes/
    └── notificationRoutes.js # API endpoints

frontend/
└── src/
    └── components/
        ├── NotificationCenter.jsx  # Main component
        └── NotificationCenter.css  # Styling
```

## Usage

The notification system is already integrated into the App component. Just start both servers:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Then open `http://localhost:5173` to see the Notification Center.

## Example

To create a notification from another component:

```javascript
const addNotification = async () => {
  await fetch('http://localhost:4000/api/notifications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Order placed successfully',
      type: 'success'
    })
  });
};
```
