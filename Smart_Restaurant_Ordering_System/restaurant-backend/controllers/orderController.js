import Order from "../models/Order.js";
import MenuItem from "../models/MenuItem.js";
import { io } from "../server.js"; // Import io from server

export const createOrder = async (req, res) => {
  try {
    // Populate menuItem references in order items
    const populatedItems = await Promise.all(
      req.body.items.map(async (item) => {
        const menuItem = await MenuItem.findById(item.menuItem);
        return {
          menuItem: item.menuItem,
          quantity: item.quantity,
          priceAtOrder: menuItem.price
        };
      })
    );
    
    const newOrder = new Order({
      tableNumber: req.body.tableNumber,
      items: populatedItems
    });
    
    const savedOrder = await newOrder.save();
    // Populate the menuItem references for the response
    await savedOrder.populate("items.menuItem");
    console.log("Order saved and populated:", savedOrder);

    console.log("Emitting new_order event:", savedOrder);
    io.emit("new_order", savedOrder); // Emit to kitchen in real-time

    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("items.menuItem");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const updatedOrder = await order.updateStatus(status);

    io.emit("update_order", updatedOrder); // Broadcast updated status
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
