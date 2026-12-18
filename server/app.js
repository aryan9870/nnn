import "dotenv/config";

import express from "express";
const app = express();
import authRoutes from "./src/route/auth.route.js";

//middlewares
app.use(express.json());


//routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/auth", authRoutes);


const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});