const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');

// Get all orders
router.get('/', async (req, res) => {
  try {
    const { status, date } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (date) {
      const startOfDay = new Date(date);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      filter.createdAt = { $gte: startOfDay, $lte: endOfDay };
    }
    
    const orders = await Order.find(filter)
      .populate('items.product', 'name price')
      .populate('createdBy', 'username fullName')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name price image')
      .populate('createdBy', 'username fullName');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new order
router.post('/', async (req, res) => {
  try {
    const { items, customerName, customerPhone, orderType, tableNumber } = req.body;
    
    // Validate items and calculate total
    let totalAmount = 0;
    const populatedItems = [];
    
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product || !product.available) {
        return res.status(400).json({ error: `Product ${item.product} not available` });
      }
      
      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;
      
      populatedItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        specialInstructions: item.specialInstructions || ''
      });
    }
    
    const order = new Order({
      items: populatedItems,
      totalAmount,
      customerName,
      customerPhone,
      orderType: orderType || 'dine-in',
      tableNumber,
      createdBy: req.body.createdBy || '507f1f77bcf86cd799439011' // Default user for now
    });
    
    await order.save();
    
    // Populate product details for response
    await order.populate('items.product', 'name price image');
    await order.populate('createdBy', 'username fullName');
    
    // Emit real-time update to cashiers
    const { app } = require('../server');
    app.get('io').emit('newOrder', order);
    
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('items.product', 'name price');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Emit real-time update
    const { app } = require('../server');
    app.get('io').emit('orderStatusUpdate', order);
    
    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
