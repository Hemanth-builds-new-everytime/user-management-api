const express = require("express");
const router = express.Router();

const { createUser, getUsers, getUserById, updateUser } = require("../controllers/user.controller");

router.post("/create-user", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.patch("/:id", updateUser);




module.exports = router;

