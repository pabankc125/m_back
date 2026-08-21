import path from "path";
import fs from "fs";

const supports = [".png", ".jpg", ".jpeg"];

// =========================
// Upload New File
// =========================
export const fileCheck = (req, res, next) => {
  try {
    const file = req.files?.product_image;

    // Image छैन भने पनि अगाडि जाने
    if (!file) {
      return next();
    }

    const ext = path.extname(file.name).toLowerCase();

    // Check image extension
    if (!supports.includes(ext)) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a valid image.",
      });
    }

    const uploadPath = `./uploads/${file.name}`;

    file.mv(uploadPath, (err) => {
      if (err) {
        console.log("🔥 FILE UPLOAD ERROR:", err);

        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      req.imagePath = `/uploads/${file.name}`;

      next();
    });
  } catch (err) {
    console.log("🔥 FILE CHECK ERROR:", err);

    return res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


// =========================
// Update Existing File
// =========================
export const updateFile = (req, res, next) => {
  try {
    const file = req.files?.product_image;
    const oldImagePath = req.body.imagePath;

    // New image छैन भने अगाडि जाने
    if (!file) {
      return next();
    }

    const ext = path.extname(file.name).toLowerCase();

    // Check image extension
    if (!supports.includes(ext)) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a valid image.",
      });
    }

    // Delete old image
    if (oldImagePath) {
      fs.unlink(`.${oldImagePath}`, (err) => {
        if (err) {
          console.log("Old image delete error:", err.message);
        }
      });
    }

    const uploadPath = `./uploads/${file.name}`;

    file.mv(uploadPath, (err) => {
      if (err) {
        console.log("🔥 FILE UPDATE ERROR:", err);

        return res.status(500).json({
          status: "error",
          message: err.message,
        });
      }

      req.imagePath = `/uploads/${file.name}`;

      next();
    });
  } catch (err) {
    console.log("🔥 UPDATE FILE ERROR:", err);

    return res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};