import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({
  origin:[
    'http://localhost:3000', 
  ]
}));

import userRoute from "../routes/userRoute.js";
app.use("/api/users/", userRoute);

import productsRoute from "../routes/productsRoute.js";
app.use("/api/products/", productsRoute);

import ordersRoute from "../routes/ordersRoute.js";
app.use("/api/orders/", ordersRoute);

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
