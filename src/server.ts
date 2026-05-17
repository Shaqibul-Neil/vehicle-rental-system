import app from "./app";
import config from "./config";
import { initDB } from "./db";

async function main() {
  try {
    await initDB();
    app.listen(config.port, () => {
      console.log(
        `Vehicle Rental Application listening on port ${config.port}`,
      );
    });
  } catch (error) {
    console.log(error);
  }
}
main();
