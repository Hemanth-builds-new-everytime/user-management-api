const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String
});

const User = mongoose.model("User", userSchema); // yaha pr mongoose ki help se model bana rkha hai "User" name ka jise fhir User name ke variable me save kra hai.

module.exports = User;

