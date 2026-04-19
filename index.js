import dotenv from "dotenv";
// dotenv.config(); 
dotenv.config({ path: "./.env" }); 

import express from "express";
import cors from 'cors';
import { adminRouter } from "./Routes/AdminRoute.js";
import { EmployeeRouter } from "./Routes/EmployeeRoute.js";
import Jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import con from "./utils/db.js";  

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "https://ems-frontend-mocha-five.vercel.app"],
    methods: ['GET', 'POST', 'PUT', "DELETE"],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/auth', adminRouter);
app.use('/employee', EmployeeRouter);
app.use(express.static('Public'));

// Debug (optional)
console.log("HOST:", process.env.DB_HOST);
console.log("USER:", process.env.DB_USER);

console.log("ENV CHECK:", process.env.DB_HOST);

const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    if(token) {
        Jwt.verify(token, "jwt_secret_key", (err ,decoded) => {
            if(err) return res.json({Status: false, Error: "Wrong Token"})
            req.id = decoded.id;
            req.role = decoded.role;
            next();
        })
    } else {
        return res.json({Status: false, Error: "Not authenticated"});
    }
}

app.get('/verify', verifyUser, (req, res)=> {
    return res.json({Status: true, role: req.role, id: req.id});
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`);
});