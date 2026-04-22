import "dotenv/config";

import { createApp } from "./server/app";

const app = createApp();
const port = Number(process.env.API_PORT ?? 4000);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

