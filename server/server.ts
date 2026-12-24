import app from "./src/app.js";
import connectDB from "./src/db/db.js";
import { config } from "./src/config/config.js";

const startServer = async (): Promise<void> => {
  try {
    const PORT = Number(config.PORT) || 8000;

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
