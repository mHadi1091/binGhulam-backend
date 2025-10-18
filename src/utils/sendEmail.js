const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  // Email options
  const mailOptions = {
    from: `${process.env.EMAIL_FROM || 'Binghulam Store'} <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.html || options.message
  };

  // Send email
  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully');
  } catch (error) {
    console.error('❌ Email error:', error);
    throw new Error('Email could not be sent');
  }
};

// Email templates
exports.sendWelcomeEmail = async (user) => {
  const html = `
    <h1>Welcome to Binghulam Store!</h1>
    <p>Hi ${user.firstName},</p>
    <p>Thank you for creating an account with us. We're excited to have you!</p>
    <p>Start shopping now and enjoy exclusive deals.</p>
    <br>
    <p>Best regards,<br>Binghulam Team</p>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Welcome to Binghulam Store',
    html
  });
};

exports.sendOrderConfirmation = async (order) => {
  const itemsList = order.items.map(item => `
    <li>${item.name} x ${item.quantity} - $${item.total.toFixed(2)}</li>
  `).join('');

  const html = `
    <h1>Order Confirmation</h1>
    <p>Hi ${order.customerInfo.firstName},</p>
    <p>Thank you for your order! Your order has been confirmed.</p>
    <br>
    <h3>Order Details:</h3>
    <p><strong>Order Number:</strong> ${order.orderNumber}</p>
    <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
    <br>
    <h3>Items:</h3>
    <ul>${itemsList}</ul>
    <br>
    <p><strong>Total:</strong> $${order.pricing.total.toFixed(2)}</p>
    <br>
    <p>We'll send you another email when your order ships.</p>
    <br>
    <p>Best regards,<br>Binghulam Team</p>
  `;

  await sendEmail({
    email: order.customerInfo.email,
    subject: `Order Confirmation - ${order.orderNumber}`,
    html
  });
};

exports.sendOrderStatusUpdate = async (order, status) => {
  const statusMessages = {
    confirmed: 'Your order has been confirmed and is being prepared.',
    processing: 'Your order is being processed.',
    shipped: `Your order has been shipped! Tracking: ${order.tracking?.trackingNumber || 'N/A'}`,
    delivered: 'Your order has been delivered. Thank you for shopping with us!',
    cancelled: 'Your order has been cancelled.'
  };

  const html = `
    <h1>Order Status Update</h1>
    <p>Hi ${order.customerInfo.firstName},</p>
    <p>${statusMessages[status]}</p>
    <br>
    <p><strong>Order Number:</strong> ${order.orderNumber}</p>
    <p><strong>Status:</strong> ${status.toUpperCase()}</p>
    <br>
    <p>Best regards,<br>Binghulam Team</p>
  `;

  await sendEmail({
    email: order.customerInfo.email,
    subject: `Order Update - ${order.orderNumber}`,
    html
  });
};

exports.sendPasswordResetEmail = async (user, resetUrl) => {
  const html = `
    <h1>Password Reset Request</h1>
    <p>Hi ${user.firstName},</p>
    <p>You requested to reset your password. Click the link below to reset it:</p>
    <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
    <br><br>
    <p>This link will expire in 10 minutes.</p>
    <p>If you didn't request this, please ignore this email.</p>
    <br>
    <p>Best regards,<br>Binghulam Team</p>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Password Reset Request',
    html
  });
};

module.exports = sendEmail;