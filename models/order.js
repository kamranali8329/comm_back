import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productid: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        productname: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
      },
    ],
    billDetail: {
      firstname: String,
      companyname: String,
      address: String,
      floor: String,
      city: String,
      phonenumber: String,
      mail: String,
      paymentmethod: String,
    },
    totalprice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
