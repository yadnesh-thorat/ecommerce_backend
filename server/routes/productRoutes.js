import express from "express";
import { getProducts, addProduct } from "../controllers/productController.js";
import Product from "../models/Product.js";

const router = express.Router();

// 📌 GET all products
router.get("/", getProducts);

// 📌 ADD a new product (for admin use)
router.post("/", addProduct);

/*  
  📌 SEED API — Insert sample data (use only once to add sample products)
  IMPORTANT: After inserting successfully, comment or delete this route.
*/
router.post("/seed", async (req, res) => {
  try {
    const sampleProducts = [
      {
        name: "Wireless Headphones",
        price: 1599,
        image: "https://cdn.mos.cms.futurecdn.net/gBzcb9R5bERqrVyBmWoYcZ-1024-80.jpg",
        category: "Electronics"
      },
      {
        name: "Smart Watch",
        price: 2499,
        image: "https://tse4.mm.bing.net/th/id/OIP.vdg6G-Iqm44cFkNa1gxhyAHaHa?pid=Api&P=0&h=220",
        category: "Gadgets"
      },
      {
        name: "Running Shoes",
        price: 1299,
        image: "https://tse3.mm.bing.net/th/id/OIP.XDX9mMgTD3npGHPPP7Mb6AHaEK?pid=Api&P=0&h=220",
        category: "Fashion"
      },
      {
        name: "Bluetooth Speaker",
        price: 1999,
        image: "https://tse2.mm.bing.net/th/id/OIP.lgS2g4XWdaXVQcEpm5LLmwHaHl?pid=Api&P=0&h=220",
        category: "Audio"
      }
    ];

    await Product.deleteMany(); // ❗Clears old data
    const createdProducts = await Product.insertMany(sampleProducts);

    res.status(201).json({
      success: true,
      message: "Sample products added successfully 🚀",
      products: createdProducts
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error seeding products", error });
  }
});

export default router;
