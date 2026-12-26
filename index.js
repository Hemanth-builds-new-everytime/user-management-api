require("dotenv").config(); // dotenv package import or dotenv ka function hai .config jo dotenv file ko read kr rha hai 

// ye line jruri hai 
// Kyunki Node.js ko batana padta hai ki .env file se configuration values load karni hain.
// Agar ye line nahi hogi, toh normal setup mein process.env.MONGO_URI undefined milega. 
// Iska kaam .env file ko read karna hai, taaki usmein likhi values process.env ke through available ho sakein.

const express = require("express");
const connectDB = require("./config/db");
const userRouter = require("./routes/user.route");


const app = express();
app.use(express.json());

app.use("/api/users", userRouter);

const PORT = process.env.PORT || 3000;
// agar .env mein PORT nahi mila, toh default port 3000 use hoga.
// process → Node.js ka built-in object hai.

app.get("/", (req, res) => {
    res.send("It is get request!")
})

app.get("/about", (req, res) => {
    res.send("This is my User Management API")
})


const startServer = async () => {

    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log("Server is running on port: ", PORT);
        });
    } catch (err) {
        console.log("Server startup failed:", err);
        process.exit(1); // iske baare me or jaanna hai but filhal ke liye ye (1 failure indicate karta hai. node.js app ko error status ke terminate krta hai.
    }

}

startServer();