import Order from "../models/order.js";
import Cart from "../models/cart.js";


export const createOrder = async (req, res) => {
  try {
   if (!req.user) {
      return res.status(401).json({ message: "user not register in E_Commerce Hub" });
    }
    const userId = req.user.id; 
    const { billDetail,paymentmethod } = req.body;
     if (!billDetail || !billDetail.firstname || !billDetail.address || !billDetail.city || !billDetail.phonenumber || !billDetail.mail) {
      return res.status(400).json({ message: "required all fields" });
    };
    if (!paymentmethod) {
      return res.status(400).json({ message: "payment method is required"})
    }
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
      paymentmethod,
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



