import express from "express";
const router = express.Router();
import { productValidationRules, validate } from "../middlewares/validators.js";
import { control } from "../controllers/productController.js"; 

router.post("/products", productValidationRules, validate, control.postRoute);
router.get("/products", control.getRoute);
router.get("/products/:id", control.getRouteById);
// router.get("/products/:name", control.getRouteByName);
router.put("/products/:id" , productValidationRules, validate, control.putRoute);
router.delete("/products/:id" , productValidationRules, validate, control.deleteRoute);
router.patch("/products/:id" , productValidationRules, validate, control.patchRoute);

export default router;
