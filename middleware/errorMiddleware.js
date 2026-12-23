const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  // Mongoose schema validation errors
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: messages
    });
  }

  // Invalid MongoDB ObjectId cast
  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID or data format"
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

module.exports = errorMiddleware;
