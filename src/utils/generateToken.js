import jwt from "jsonwebtoken";
import crypto from "crypto";
import 'dotenv/config'

// for the user to actually loing, we are going to generate a token to represnt that instance of the user 
// being logged in, and we are going to use that token to verify the user on subsequent requests.

// const getSecret = () => {
//     if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
//     const secret = crypto.randomBytes(32).toString("base64");
//     console.warn("Warning: JWT_SECRET not set. Using a temporary secret (development only).");
//     return secret;
// };

const generateToken = (userId, res) => {
    const payload = { id: userId };
    const secret = process.env.JWT_SECRET;
    const token = jwt.sign(payload, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });

    res.cookie("jwt", token, 
        { httpOnly: true, secure: process.env.NODE_ENV === "production"
        , sameSite: "strict", // this is to prevent CSRF attacks by ensuring the cookie is only sent in requests originating from our own domain.
         maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days... // this sets the cookie to expire in 7 days, which should match the expiration time of the JWT token itself. This way, the cookie will automatically be removed from the client's browser when the token expires, enhancing security by ensuring that expired tokens cannot be used for authentication.
        });
    return token;
}


export default generateToken;