const User = require("../models/user.model")

// create user logic 
const createUser = async (req, res) => {

    try {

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

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// get user logic
const getUsers = async (req, res) => {

    try {
        const users = await User.find();
        return res.status(200).json({
            success: true,
            message: "Users fetched successfully!",
            users: users
        })
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}


module.exports = { createUser, getUsers };