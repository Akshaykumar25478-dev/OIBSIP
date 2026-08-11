const express = require("express");
const { register, login } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile",auth, (req,res) => {
    res.json({
        success:true,
        message: "Welcome",
        user:req.user,
    });
});

module.exports = router;