import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String },
  image: { type: String }
});

menuItemSchema.methods.updateDetails = function(details) {
  if (details.name) this.name = details.name;
  if (details.description) this.description = details.description;
  if (details.price) this.price = details.price;
  if (details.category) this.category = details.category;
  if (details.image) this.image = details.image;
  return this.save();
};

export default mongoose.model("MenuItem", menuItemSchema);
