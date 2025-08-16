import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/product.js";
import categoryRoutes from "./routes/category.js";
import cartRoutes from "./routes/cart.js";
import orderRoutes from "./routes/order.js";
import swagger from "./utils/swagger.js";
import errorHandler from './middlewares/errorHandler.js';

const createApp = async () => {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: "5mb" }));
  app.use(express.urlencoded({ extended: true }));
  if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

  app.use("/auth", authRoutes);
  app.use("/products", productRoutes);
  app.use("/categories", categoryRoutes);
  app.use("/cart", cartRoutes);
  app.use("/orders", orderRoutes);

  swagger(app);
    app.use(errorHandler);

  return app;
};

export default createApp;
