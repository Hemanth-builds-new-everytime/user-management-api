const User = require("../models/user.model")

// create user logic 
const createUser = async (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "All fields are required!"
        })
    }

    // User.create() mongoose model hai jisse db me user save ho rha hai 
    const user = await User.create({
        name: name,
        email: email
    })

    return res.status(201).json({
        success: true,
        message: "User created successfully!",
        user: user 
    })

}

module.exports = { createUser };