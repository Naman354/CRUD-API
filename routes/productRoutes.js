import express from "express";
const router = express.Router();
import { productValidationRules, validate } from "../middlewares/validators.js";
import { control } from "../controllers/productController.js"; 
import { verifyToken } from "../middlewares/authMiddleware.js";

router.use(verifyToken);

router.post("/products", productValidationRules, validate, control.postRoute);
router.get("/products", control.getRoute);
router.get("/products/:id", control.getRouteById);
router.put("/products/:id" , control.putRoute);
router.delete("/products/:id" , control.deleteRoute);
router.patch("/products/:id" , control.patchRoute);

export default router;
