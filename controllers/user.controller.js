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

// get user by id logic
const getUserById = async (req, res) => {
    const userId = req.params.id;

    try {
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User doesn't exist"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully!",
            user: user
        })

    } catch (err) {
        console.log(err.name);
        if (err.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Bad Request"
            })
        }

        // internal server error response.
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }


}

// update user logic 
const updateUser = async (req, res) => {
    const userId = req.params.id;
    const updateData = req.body;

    try {
        // Object.keys() obj ki saari keys ka array deta hai 
        if (Object.keys(updateData) === 0) {
            return res.status(400).json({
                success: false,
                message: "Data is empty"
            })
        }

        const user = await User.findByIdAndUpdate(userId, updateData, {
            // new: true, // updated data return krega or agar nhi likhoge to purana wala hi dikhayega
            returnDocument: "after", // ye new: true ka new recommendation hai.
            runValidators: true // Update ke time validation check karo. schema wale part ka hai 
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User with this id does not exist!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User information updated successfully!",
            user: user
        })

    } catch (err) {
        console.log(err.name);
        if (err.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Bad Request"
            })
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

// Delete user logic 

const deleteUser = async (req, res) => {
    const userId = req.params.id;

    try {

        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully!",
            user: user
        })

    } catch (err) {
        console.log(err.name);
        if (err.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Bad Request"
            })
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}


module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };