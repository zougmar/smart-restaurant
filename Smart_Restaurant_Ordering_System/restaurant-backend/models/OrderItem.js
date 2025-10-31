import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
  quantity: { type: Number, required: true, min: 1 },
  priceAtOrder: { type: Number, required: true }
});

orderItemSchema.methods.subtotal = function() {
  return this.priceAtOrder * this.quantity;
};

export default mongoose.model("OrderItem", orderItemSchema);
