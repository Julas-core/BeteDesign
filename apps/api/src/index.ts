import "dotenv/config";

import { env } from "./config/env";
import { createApp } from "./server/app";

const app = createApp();

app.listen(env.API_PORT, () => {
  console.log(`API listening on http://localhost:${env.API_PORT}`);
});
