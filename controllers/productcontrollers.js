import mongoose from "mongoose";
import product from "../models/Products.js";

// =========================
// ADD PRODUCT
// =========================
export const addproduct = async (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);
  console.log("IMAGE:", req.imagePath);

  const {
    product_name,
    product_price,
    product_detail,
    product_brand,
  } = req.body;

  try {
    await product.create({
      product_name,
      product_image: req.imagePath,
      product_price,
      product_detail,
      product_brand,
    });

    return res.status(201).json({
      status: "success",
      message: "Product Added successfully",
    });
  } catch (err) {
    console.log("🔥 ADD PRODUCT ERROR:", err);
    console.log("🔥 ERROR MESSAGE:", err.message);

    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }
};


// =========================
// GET ALL PRODUCTS
// =========================
export const getAllproduct = async (req, res) => {
  const objectFields = ["sort", "fields", "search", "page", "limit"];

  try {
    const queryObject = { ...req.query };

    objectFields.forEach((ele) => delete queryObject[ele]);

    let query = product.find(queryObject);

    // SORT
    if (req.query.sort) {
      const sorts = req.query.sort.split(",").join(" ");
      query = query.sort(sorts);
    }

    // FIELDS
    if (req.query.fields) {
      const fields = req.query.fields.split(",").join(" ");
      query = query.select(fields);
    }

    // PAGINATION
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    query = query
      .select("-createdAt -updatedAt")
      .skip(skip)
      .limit(limit);

    const products = await query;

    const total = await product.countDocuments();

    return res.status(200).json({
      status: "success",
      length: products.length,
      total,
      data: products,
    });
  } catch (err) {
    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }
};


// =========================
// GET PRODUCT BY ID
// =========================
export const getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid Product ID",
      });
    }

    const productData = await product.findById(id);

    if (!productData) {
      return res.status(404).json({
        status: "error",
        message: "Product not found",
      });
    }

    return res.status(200).json({
      status: "success",
      data: productData,
    });
  } catch (err) {
    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }
};


// =========================
// UPDATE PRODUCT
// =========================
export const updateProduct = async (req, res) => {
  const { id } = req.params;

  const {
    product_name,
    product_price,
    product_detail,
    category,
    countInStock,
  } = req.body;

  const imagePath = req.imagePath;

  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid Product ID",
      });
    }

    if (!imagePath) {
      await product.findByIdAndUpdate(id, {
        product_name,
        product_price,
        product_detail,
        category,
        countInStock,
      });
    } else {
      await product.findByIdAndUpdate(id, {
        product_name,
        product_price,
        product_detail,
        product_image: imagePath,
        category,
        countInStock,
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Updated successfully",
    });
  } catch (err) {
    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }
};