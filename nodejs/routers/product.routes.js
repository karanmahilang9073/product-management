const router = require("express").Router();
const productController = require("../controllers/product.controllers");
const { authMiddleware } = require("../middlewares/auth.Middleware");

router.post("/", authMiddleware,productController.createProduct);
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.put("/:id", authMiddleware, productController.updateProduct);
router.delete("/:id", authMiddleware, productController.deleteProduct);

module.exports = router;