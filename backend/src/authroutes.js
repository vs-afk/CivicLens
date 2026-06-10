const router = require("express").Router();

const {
    register,
    login
} = require("./auth")

router.post("/auth/register", register);
router.post("/auth/login", login);

module.exports = router;