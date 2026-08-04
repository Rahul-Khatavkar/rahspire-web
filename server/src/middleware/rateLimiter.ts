import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute per IP

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    success: false,
    error: "Too many requests. Please wait a minute and try again.",
  },
});