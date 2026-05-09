// import { verifyToken } from "jsonwebtoken";
import { cookieLogin, login, logout, register, updateUser } from "../controllers/user.controllers.js";

import { verifyToken } from "../middlewares/verifyToken.js";
import { validateUpdate } from "../middlewares/validateUpdate.js";
import { upload } from "../middlewares/uploadImage.js";
import { verifyTokenCookie } from "../middlewares/verifyTokenCookie.js";
;

//7. function to register and login user
export function userRoutes(app) {
    //Public routees
    app.post('/register', upload.single('avatar'), register);
    // app.post('/register', register);
    app.post('/login', login);

    app.put('/user/update', verifyToken, validateUpdate, updateUser);

    // app.get('/allUsers', allUsers);

    //Using Cookies
    app.post('/cookieLogin', cookieLogin);
    app.put('/user/cookieUpdate', verifyTokenCookie, updateUser);
    app.post('/logout', logout);

}

