import dotenv from "dotenv";
import {sequelize} from "./src/config/db.js";
import createApp from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

(async () => {
  const app = await createApp();
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: process.env.NODE_ENV !== "production" });
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start", err);
    process.exit(1);
  }
})();
