import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
    },
    category: {
      type: String,
    },
    stock: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);
mongoose.connection.on("connected", () => {
  console.log("Connected to:", mongoose.connection.name);
});
const Product = mongoose.model("Product", productSchema);

export default Product; 