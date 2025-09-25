import wish from "../models/wish.js";
import Product from "../models/product.js";


export const addwish = async (req, res) => {
  try {
    const userId = req.user.id;

    const { productid } = req.body || {}; // safe destructuring
    
    if (!productid) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const product = await Product.findById(productid);
    console.log("Productssss", product);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let wishlist = await wish.findOne({ userid: userId });
    if (!wishlist) {
      wishlist = new wish({ userid: userId, items: [] });
    }

    const itemIndex = wishlist.items.findIndex(
      (item) => item.productid.toString() === productid
    );

    if (itemIndex === -1) {
      wishlist.items.push({
        productid: product._id,
        productname: product.name,
        description: product.description,
        price: product.price,
        images: product.images
      });
    }

    await wishlist.save();
    res.json(wishlist);
  } catch (error) {
    console.error("Add Wishlist Error:", error);
    res.status(500).json({ message: "Wishlist update failed", error: error.message });
  }
};


export const getwish = async (req, res) => {
  try {
    const userId = req.user.id;

    const wishlist = await wish
      .findOne({ userid: userId })
      .populate("items.productid", "name price images");

    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    res.json(wishlist);
  } catch (error) {
    console.error("Get Wishlist Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const removewish = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    let wishlist = await wish.findOne({ userid: userId });
    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    wishlist.items = wishlist.items.filter(
      (item) => item.productid.toString() !== productId
    );

    await wishlist.save();
    res.json(wishlist);
  } catch (error) {
    console.error("Remove Wishlist Error:", error);
    res.status(500).json({ message: "Remove failed", error: error.message });
  }
};


export const clearwish = async (req, res) => {
  try {
    const userId = req.user.id;

    let wishlist = await wish.findOne({ userid: userId });
    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    wishlist.items = [];
    await wishlist.save();

    res.json(wishlist);
  } catch (error) {
    console.error("Clear Wishlist Error:", error);
    res.status(500).json({ message: "Clear failed", error: error.message });
  }
};
