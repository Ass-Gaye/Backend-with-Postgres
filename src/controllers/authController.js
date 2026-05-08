import  prisma  from '../config/db.js';
import bcrypt from 'bcryptjs';
import generateToken from '../utils/generateToken.js';
import 'dotenv/config'

const register = async (req, res) => {
    const {name, email, password} = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please provide name, email and password"
        });
        
    }

    //checks if user already exists
    const existingUser = await prisma.User.findUnique({
        where: {
            email: email
        }
    });

    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }


    //salt = is the represntation of how hashed do you want your password to be,
    //  the higher the salt, the more secure your password will be, but it will also take more time to
    //  hash and compare passwords. A common value for salt is 10, which is a good balance between 
    // security and performance.
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.User.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    });

    const token = generateToken(user.id, res);

    res.status(201).json({
        message: "User created successfully",
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });

}


// for logging we are going to be working with JWTs which is jason web tokens, a way to verify credentials
//JWTs are small signed tokens that will allowed the server to verify if a user is who they are without having to 
//store the information about the session on the backend.
//so it's exremely useful for authentication and authorization in web applications, 
// especially in stateless applications where the server does not maintain any session information about the user.
const login = async (req, res) => {
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please provide email and password"
        });
    }

    const user = await prisma.User.findUnique({
        where: {
            email: email
        }
    });

    if (!user) {
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }

    // Generate JWT token
    const token = generateToken(user.id, res);

    res.status(200).json({
        message: "Login successful",

        data: {
            id: user.id,
            email: user.email   
        },

        token: token
    });
};


// loging out is as simple as clearing the cookie that contains the JWT token,
//  since we are using cookies to store the token on the client side,
//  we can simply clear the cookie to log the user out. 
// This will remove the token from the client's browser,
//  effectively logging them out of the application.
const logout = async (req, res) => {
    // res.clearCookie("token", {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV === "production"
    // });

    //OR
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    });

    res.status(200).json({
        message: "Logout successful"
    });
};

export { register, login, logout };

