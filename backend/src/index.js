import express from "express";
import "dotenv/config";

import {connectDB} from "./lib/db.js";
const app = express();
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port: ${PORT}`);
});