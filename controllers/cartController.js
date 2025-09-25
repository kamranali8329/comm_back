import Cart from "../models/cart.js";
import Product from "../models/product.js";

export const AddCart = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const items = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Invalid cart items" });
    }

    let cart = await Cart.findOne({ userid: userId });
    if (!cart) {
      cart = new Cart({ userid: userId, items: [], totalprice: 0 });
    }

    for (const item of items) {
      const { productid, quantity } = item;

      const product = await Product.findById(productid);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${productid}` });
      }

      const itemIndex = cart.items.findIndex(
        (i) => i.productid.toString() === productid
      );
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
        cart.items[itemIndex].price = product.price * quantity;
      } else {
        cart.items.push({
          productid: product._id,
          productname: product.name,
          quantity: quantity,
          price: product.price * quantity,
        });
      }
    }

    cart.totalprice = cart.items.reduce((acc, item) => acc + Number(item.price), 0);
    await cart.save();
    res.json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Cart update failed", error });
  }
};
export const getCart = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const cart = await Cart.findOne({ userid: userId }).populate("items.productid", "name price images");
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    res.json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};
export const updateCartQuantity = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { productId } = req.params;
    const { action } = req.body;

    const cart = await Cart.findOne({ userid: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const itemIndex = cart.items.findIndex(item => item.productid.toString() === productId);
    if (itemIndex === -1) return res.status(404).json({ message: "Item not found" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (action === "increase") {
      cart.items[itemIndex].quantity += 1;
    } else if (action === "decrease") {
      cart.items[itemIndex].quantity -= 1;
      if (cart.items[itemIndex].quantity <= 0) {
        cart.items.splice(itemIndex, 1);
      }
    }

    if (cart.items[itemIndex]) {
      cart.items[itemIndex].price = product.price * cart.items[itemIndex].quantity;
    }

    cart.totalprice = cart.items.reduce((acc, item) => acc + Number(item.price), 0);
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Update failed", error });
  }
};
export const removeCartItem = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userid: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(item => item.productid.toString() !== productId);
    cart.totalprice = cart.items.reduce((acc, item) => acc + Number(item.price), 0);
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Remove failed", error });
  }
};

