import express from "express";
import { createOrder, getMyOrders, deleteOrder } from "../controllers/ordersController.js";
import { verifyToken } from "../middleware/authmiddleware.js";

const routes = express.Router();

routes.post("/new", verifyToken, createOrder);
routes.get("/all", verifyToken, getMyOrders);
routes.delete("/:id", verifyToken, deleteOrder);

export default routes;
