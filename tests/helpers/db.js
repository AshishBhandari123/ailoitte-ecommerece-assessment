import dotenv from "dotenv";
dotenv.config({ path: ".env.test" });
import { sequelize } from "../../src/config/db.js";

import models from "../../src/models/index.js";

beforeAll(async () => {
  await models.sequelize.authenticate();
  await models.sequelize.sync({ force: true });
});

afterEach(async () => {
  const { User, Category, Product, CartItem, Order, OrderItem } = models;
  await User.destroy({ where: {} });
});

afterAll(async () => {
  await models.sequelize.close();
});

export { sequelize };
