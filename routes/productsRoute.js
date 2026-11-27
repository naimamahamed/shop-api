import express from "express";
import { createProduct, getAllProducts, deleteProduct } from "../controllers/productsController.js";
import { verifyToken } from "../middleware/authmiddleware.js";
import { adminCheck } from "../middleware/adminmiddleware.js";

const routes = express.Router();

routes.post("/new", verifyToken, adminCheck, createProduct);
routes.get("/all", getAllProducts);
routes.delete("/delete/:id", verifyToken, adminCheck, deleteProduct);

export default routes;
