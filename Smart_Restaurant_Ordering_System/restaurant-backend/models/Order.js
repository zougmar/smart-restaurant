import mongoose from "mongoose";
import OrderItem from "./OrderItem.js";

const orderSchema = new mongoose.Schema({
  tableNumber: { type: Number, required: true },
  items: [OrderItem.schema],
  status: { type: String, enum: ["pending", "preparing", "ready", "served"], default: "pending" }
}, { timestamps: true });

orderSchema.methods.updateStatus = function(newStatus) {
  this.status = newStatus;
  return this.save();
};

export default mongoose.model("Order", orderSchema);
