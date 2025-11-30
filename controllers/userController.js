const asyncHandler = require("express-async-handler"); 
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");



const registerUser = asyncHandler(async (req, res) => {
     console.log("👉 registertUser hit with body:", req.body);

    const {username, email, password, phone} = req.body;

    if(!username || !email || !password || !phone){
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const userAvailable = await User.findOne({email});
    if(userAvailable){
        res.status(400);
        throw new Error("User already registered");
    }
    //Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed password is :", hashedPassword);


    const user = await User.create({
        username,
        email,
        password: hashedPassword,
        phone,
    });
    console.log(`User created ${user}`);
   
  if (!user) {
    res.status(400);
    throw new Error("User data is not valid");
  }

  return res.status(201).json({
    _id: user.id,
    email: user.email,
  });
});

const loginUser = asyncHandler(async (req, res) => {
    const {email, password} = req.body;

    if(!email || !password){
        res.status(400);
        throw new Error("All fields are mandatory");

    }
    const user = await User.findOne({email});
    if(user && (await bcrypt.compare(password, user.password))){
        const accessToken = jwt.sign(
            {
                user: {
                    username: user.username,
                    email: user.email,  
                    id: user.id,
                },
            },
            process.env.ACCESS_TOKEN_SECRET,
            {expiresIn: "15m"}
        );
        res.status(200).json({accessToken});
    } else {
        res.status(401);
        throw new Error("Email or password is not valid");
    }
    res.status(200).json({ message: "User logged in successfully" });

});

const getCurrentUser = asyncHandler(async (req, res) => {
    res.json(req.user);

   

});

module.exports = {registerUser, loginUser, getCurrentUser}