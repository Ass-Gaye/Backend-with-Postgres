import jwt from 'jsonwebtoken';
import  prisma  from '../config/db.js';
import 'dotenv/config'

export const authMiddleware = async (req, res, next) => {
    console.log('auth middleware reach......');

    // first checking if the token is in the header or in the cookies...
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(" ")[1];
        
    }
    else if (req.cookies?.jwt) {
        token = req.cookies.jwt;
        
    }

    //if token is not found throw an error....
    if (!token) {
        return res.status(401).json({
            Error: "Not Authorized, No token provided"
        });
        
    }

    //if it's found verify and extract the userId
    try {
        //verify the token with the secret we use to sign it with...
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //finding and extracting the user from the token....
        const user = await prisma.User.findUnique({
            where: {
                id: decoded.id
            }

        });

        //if user not found throw an error
        if (!user) {
            return status(401).json({
                Error: "User no longer exist"
            });
            
        }

        //else attched the user object into the request
        req.user = user // we just added the user as a field to the request object
                        // now for every request we acn access the usreId from it...

        
        next();

    } catch (error) {
        res.status(401).json({
            Error: "Not Authorized token failed"
        });
        
    }
    

    
};

