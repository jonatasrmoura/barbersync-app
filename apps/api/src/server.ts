import dotenv from "dotenv";
import { app } from "./app.js";

// Load environment variables
dotenv.config();

const PORT = process.env["PORT"] ? parseInt(process.env["PORT"], 10) : 3333;

const start = async () => {
  try {
    await app.listen({ port: PORT, host: "0.0.0.0" });
    // eslint-disable-next-line no-console
    console.log(`🚀 BarberSync API starting on http://localhost:${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
