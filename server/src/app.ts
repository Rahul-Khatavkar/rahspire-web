import express, { type Request, type Response } from "express";
import cors from "cors";
import geminiRoutes from "./routes/gemini.routes.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import helmet from "helmet";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api", apiLimiter, geminiRoutes);

app.get("/", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    message: "Rahspire API is running",
  });
});

export default app;