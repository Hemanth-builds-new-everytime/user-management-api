const express = require("express");
const router = express.Router();

const { createUser, getUsers } = require("../controllers/user.controller");

router.post("/create-user", createUser);
router.get("/", getUsers);

module.exports = router;

