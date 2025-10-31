import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import MenuItem from "./models/MenuItem.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedData = async () => {
  await User.deleteMany();
  await MenuItem.deleteMany();

  // Users
  const users = [
    { name: "Admin User", email: "admin@example.com", password: "123456", role: "admin" },
    { name: "Kitchen Staff", email: "kitchen@example.com", password: "123456", role: "kitchen" },
    { name: "Waiter John", email: "waiter@example.com", password: "123456", role: "waiter" },
    { name: "Customer Alice", email: "customer@example.com", password: "123456", role: "customer" },
  ];

  for (let u of users) {
    u.password = await bcrypt.hash(u.password, 10);
    await User.create(u);
  }

  console.log("Users created!");

  // Menu items with images
  const menuItems = [
    {
      name: "Margherita Pizza",
      price: 12.99,
      category: "Pizza",
      image: "https://www.tasteofhome.com/wp-content/uploads/2024/03/Margherita-Pizza-_EXPS_TOHVP24_275515_MF_02_28_1.jpg"
    },
    {
      name: "Pepperoni Pizza",
      price: 14.99,
      category: "Pizza",
      image: "https://images.unsplash.com/photo-1594007657386-0c19ef4a5bfb?auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Coca Cola",
      price: 2.5,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1598514982670-1334211e9c1e?auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Water Bottle",
      price: 1.0,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1582719478179-4c5a36b5f824?auto=format&fit=crop&w=500&q=60"
    },
    {
      name: "Caesar Salad",
      price: 9.99,
      category: "Salads",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=500&q=60"
    }
  ];

  await MenuItem.insertMany(menuItems);
  console.log("Menu items created!");

  mongoose.connection.close();
};

connectDB().then(seedData);
