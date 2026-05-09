import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/keyConfig.js";

export function verifyToken(req, res, next) {
     // 1. Grab the token from the Header
    const authHeader = req.header("Authorization");  // Get the Authorization header from the incoming request. This header typically contains the JWT token in the format

     // 2. If no header exists, stop them right here
    if (!authHeader) {
        return res.status(401).json({ message: "Access Denied: Login required" }); // If the Authorization header is missing, return a 401 Unauthorized response with a message indicating that no token was provided.
    }

    try {
        // 3. Extract the token (Removing the word "Bearer")
        // ["bearer", "fjfjdjjbd"]
        const token = authHeader.split(" ")[1]; // Extract the token from the Authorization header. The header is expected to be in the format "Bearer <token>", so we split the string by space and take the second part (index 1) which is the actual token.

        // 4. Verify the token with your Secret Key
        const verified = jwt.verify(token, JWT_SECRET); // Verify the token using the jwt.verify() method. This checks if the token is valid and was signed with the correct secret key (JWT_SECRET). If the token is valid, it returns the decoded payload (which typically contains user information).
        console.log("verified token:", verified); // Log the decoded token for debugging purposes.

        // 5. Save the user data into the 'req' object for the controller to use
        req.user = verified; // Attach the decoded token (user information) to the request object (req.user) so that it can be accessed in subsequent middleware or route handlers.

        // 6. Go to the next function (the Controller)

        next(); // Call the next middleware function in the stack. This allows the request to proceed to the next handler after successful token verification.  
    }

    catch (error) {
        res.status(403).json({ message: "Invalid Token" }); // If there is an error during token verification (e.g., token is invalid, expired, or not properly formatted), return a 403 Forbidden response with a message indicating that the token is invalid.
    }
};