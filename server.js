const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); // Keep uuid for generating order IDs
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;
const ORDERS_FILE_PATH = path.resolve(__dirname, 'orders.json');

// --- Nodemailer Configuration ---
// TODO: Replace these with your own email service credentials.
// For Gmail, you'll need to generate an "App Password".
// See: <https://support.google.com/accounts/answer/185833>
const transporter = nodemailer.createTransport({
  service: 'gmail', // Or another service like 'hotmail', 'yahoo', etc.
  auth: {
    user: 'fabpayasso@gmail.com', // Your email address for SENDING
    pass: 'yyhs qiya uezw iyou',    // Your app password (not your regular password)
  },
});

// Middleware
// This allows your frontend (at port 8000) to talk to your backend (at port 3000)
app.use(cors());
app.use(express.json());

// Endpoint to get all saved orders
app.get('/orders', (req, res) => {
  try {
    if (!fs.existsSync(ORDERS_FILE_PATH)) {
      return res.json([]);
    }
    const data = fs.readFileSync(ORDERS_FILE_PATH, 'utf8');
    res.json(JSON.parse(data || '[]'));
  } catch (error) {
    console.error('Error reading or parsing orders.json:', error);
    res.status(500).json({ message: 'Failed to read orders data.' });
  }
});

// Endpoint to receive new orders
app.post('/orders', async (req, res) => {
  try {
    const newOrder = req.body;
    newOrder.id = uuidv4();
    newOrder.status = 'new'; // Set initial status for new orders
    console.log('Received a new order for:', newOrder.customerName);

    let orders = [];
    if (fs.existsSync(ORDERS_FILE_PATH)) {
      const data = fs.readFileSync(ORDERS_FILE_PATH, 'utf8');
      if (data) {
        orders = JSON.parse(data);
      }
    }
    orders.push(newOrder);
    fs.writeFileSync(ORDERS_FILE_PATH, JSON.stringify(orders, null, 2));

    // --- Send Email Notification ---
    try {
      const emailHtml = `
        <h1>New Order Received!</h1>
        <p><strong>Customer:</strong> ${newOrder.customerName}</p>
        <p><strong>Contact:</strong> ${newOrder.phone} | ${newOrder.email}</p>
        <p><strong>Address:</strong> ${newOrder.address}</p>
        <p><strong>Total:</strong> Ksh ${newOrder.total}</p>
        <h3>Items:</h3>
        <ul>
          ${newOrder.items.map(item => `<li>${item.quantity}x ${item.name} (${item.style}, ${item.size}) ${item.badge ? '(w/ Badge)' : ''}${item.sockPreference ? ` • ${item.sockPreference}` : ''}</li>`).join('')}
        </ul>
      `;
      await transporter.sendMail({
        from: '"Designer\'s Web" <fabpayasso@gmail.com>', // Use the same email as in the transporter
        to: 'fabpayasso@gmail.com', // The address that receives the order notification
        subject: `New Order from ${newOrder.customerName}`,
        html: emailHtml,
      });
      console.log('Order notification email sent successfully.');
    } catch (emailError) {
      console.error('Failed to send order notification email:', emailError);
      // We don't stop the order from succeeding, just log the email error.
    }

    res.status(200).json({ message: 'Order received successfully!' });
  } catch (error) {
    console.error('Failed to save order:', error);
    res.status(500).json({ message: 'Failed to save order.' });
  }
});

// Endpoint to mark an order as read
app.post('/orders/:orderId/mark-as-read', (req, res) => {
  const { orderId } = req.params;
  try {
    if (!fs.existsSync(ORDERS_FILE_PATH)) {
      return res.status(404).json({ message: 'Orders file not found.' });
    }
    const data = fs.readFileSync(ORDERS_FILE_PATH, 'utf8');
    let orders = JSON.parse(data);
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    orders[orderIndex].status = 'read';
    fs.writeFileSync(ORDERS_FILE_PATH, JSON.stringify(orders, null, 2));
    res.status(200).json({ message: 'Order marked as read.' });
  } catch (error) {
    console.error('Failed to mark order as read:', error);
    res.status(500).json({ message: 'Failed to update order status.' });
  }
});
// --- Server Start and Shutdown ---
const server = app.listen(PORT, () => {
  console.log(`✅ Backend server is running and listening at http://127.0.0.1:${PORT}`);
}).on('error', (err) => {
  console.error('❌ Failed to start server:', err.message);
});

app.get('/shutdown', (req, res) => {
  console.log('Shutdown signal received. Closing server.');
  res.send('Server is shutting down...');
  server.close(() => process.exit(0));
});
