import createApp from "../../src/app.js";

let app;

beforeAll(async () => {
  app = await createApp();
});

export default () => app;
