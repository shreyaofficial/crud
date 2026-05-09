//1.
import express from "express";
import dns  from 'node:dns';
//6.
import cors from "cors";
import cookieParser from "cookie-parser";

//2. Create an instance of Express, poori application
const app = express();
//4.
import mongoose from "mongoose";

import { userRoutes } from "./routes/user.routes.js";
import { commentRoutes } from "./routes/comment.routes.js";
import { MONGO_URL } from "./config/keyConfig.js";



dns.setServers(['8.8.8.8', '8.8.4.4']); // Use Google Public DNS
// Now proceed with your connection
// mongoose.connect(process.env.MONGO_URI);


//5. Install Mongodb Compass and create a cluster, then create a database and collection. Get the connection string and replace it in the code below.

// mongoose.connect('mongodb://127.0.0.1:27017/crud') //returns a promise
mongoose.connect(MONGO_URL) //returns a promise
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB", err);
    });


//6. middlewares
app.use(cors());
app.use(express.json()); //body parser, to parse the incoming request body as JSON
app.use(cookieParser());

//root route at the base URL - to test if the server is running - not necessary but good for testing
app.get("/", (req, res) => {
    res.send("Welcome to the CRUD API");
});

//8. Importing routes after creating them in routes/user.routes.js //7
// userRoutes(app);
userRoutes(app);
commentRoutes(app);



//3. Middleware to parse JSON bodies
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


