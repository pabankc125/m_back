import jwt from "jsonwebtoken";


// =========================
// USER CHECK
// =========================
export const userCheck = (req, res, next) => {
  try {
    const authHeader = req.headers?.authorization;

    // Authorization header छैन
    if (!authHeader) {
      return res.status(401).json({
        status: "error",
        message: "Authorization token is required",
      });
    }

    // Bearer token निकाल्ने
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "Token is required",
      });
    }

    // Token verify गर्ने
    const decode = jwt.verify(token, "toky");

    console.log("✅ DECODED TOKEN:", decode);

    const { userId, isAdmin } = decode;

    req.userId = userId;
    req.isAdmin = isAdmin;

    next();

  } catch (err) {
    console.log("🔥 JWT ERROR:", err);

    return res.status(401).json({
      status: "error",
      message: err.message,
    });
  }
};


// =========================
// ADMIN CHECK
// =========================
export const adminCheck = (req, res, next) => {
  try {
    if (req.isAdmin) {
      next();
    } else {
      return res.status(403).json({
        status: "error",
        message: "Unauthorized. Admin access required.",
      });
    }
  } catch (err) {
    console.log("🔥 ADMIN CHECK ERROR:", err);

    return res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};