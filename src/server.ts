import { env } from "./infra/env.js";
import { app } from "./infra/http/app.js";
import { setupShutdown } from "./infra/shutdown.js";

app.listen({ host: "::", port: env.PORT }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});

setupShutdown(app);
