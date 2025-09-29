import Order from "../models/order.js";
import Cart from "../models/cart.js";


export const createOrder = async (req, res) => {
  try {
    //  console.log("REQ.USER:", req.user); 
    const userId = req.user.id; 
    const { billDetail } = req.body;
    const cart = await Cart.findOne({ userid: userId }).populate("items.productid");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }


    const newOrder = new Order({
      userId,
      items: cart.items.map((item) => ({
        productid: item.productid._id,
        productname: item.productid.name,
        quantity: item.quantity,
        price: item.price,
      })),
      billDetail,
      totalprice: cart.totalprice,
    });

    await newOrder.save();

   
    cart.items = [];
    cart.totalprice = 0;
    await cart.save();

   
    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};


export const getOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Get Orders Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};



