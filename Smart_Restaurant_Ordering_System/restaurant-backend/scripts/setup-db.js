import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import MenuItem from "../models/MenuItem.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const setupDB = async () => {
  try {
    // Create admin user if it doesn't exist
    const adminExists = await User.findOne({ email: "admin@example.com" });
    if (!adminExists) {
      const admin = new User({
        name: "Admin User",
        email: "admin@example.com",
        password: "123456",
        role: "admin"
      });
      await admin.save();
      console.log("Admin user created!");
    }

    // Create kitchen user if it doesn't exist
    const kitchenExists = await User.findOne({ email: "kitchen@example.com" });
    if (!kitchenExists) {
      const kitchen = new User({
        name: "Kitchen Staff",
        email: "kitchen@example.com",
        password: "123456",
        role: "kitchen"
      });
      await kitchen.save();
      console.log("Kitchen user created!");
    }

    // Create some menu items if they don't exist
    const itemsExist = await MenuItem.find();
    if (itemsExist.length === 0) {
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
    }

    console.log("Database setup complete!");
    mongoose.connection.close();
  } catch (err) {
    console.error("Error setting up database:", err);
    mongoose.connection.close();
    process.exit(1);
  }
};

connectDB().then(setupDB);
