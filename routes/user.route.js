const express = require("express");
const router = express.Router();

const { createUser, getUsers, getUserById, updateUser, deleteUser } = require("../controllers/user.controller");

router.post("/create-user", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.patch("/:id", updateUser);
router.delete("/:id", deleteUser);




module.exports = router;

