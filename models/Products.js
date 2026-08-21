import mongoose from "mongoose";
const ProductSchema = mongoose.Schema(
  {
    product_name: {
      type: String,
      required: true,
    },
    product_detail: {
      type: String,
      required: true,
    },
    product_price: {
      type: Number,
      required: true,
    },
     product_brand: {
      type: String,
      required: true,
    },
    product_image:{
      type: String,
      requred: true
    },
  
  },{
    timestamps: true,
  }
);
const Product = mongoose.model("Product", ProductSchema);

export default Product;