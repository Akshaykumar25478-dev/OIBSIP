const express = require("express");
const adminMiddleware = require("../middleware/adminMiddleware");
const {
  addPizza,
  getAllPizzas,
  deletePizza,
  updatePizza,
} = require("../controllers/pizzaController");

const auth = require("../middleware/authMiddleware");

const router = express.Router();


// Get All Pizzas
router.get("/all", getAllPizzas);
router.post("/add", auth, adminMiddleware, addPizza);

router.put("/update/:id", auth, adminMiddleware, updatePizza);

router.delete("/delete/:id", auth, adminMiddleware, deletePizza);

router.get("/test", (req, res) => {
  res.send("Pizza Route Working");
});

module.exports = router;