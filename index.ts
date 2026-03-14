import express from "express";
import { RegisterRoutes } from "./build/routes";

const app = express();
app.use(express.json());

RegisterRoutes(app);

app.listen(3000, () => {
  console.log("KiteAI MCP Server running on port 3000");
});