const express = require("express");
const router = express.Router();

const {
    getRouteById,
    deleteRoute,
    putRoute,
    patchRoute,
    postRoute,
    getRoute,
} = require("../controllers/productController");

router.post("/products", postRoute);
router.get("/products", getRoute);
router.get("/products/:id", getRouteById);
router.put("/products/:id" , putRoute);
router.delete("/products/:id" , deleteRoute);
router.patch("/products/:id" , patchRoute);

module.exports = router;