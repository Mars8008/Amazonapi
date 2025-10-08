const express = require("express")
const dotenv = require("dotenv")
const logger = require("./middleware/logger")
const morgan = require("morgan")
const connectDB = require("./config/db")
//appiin tohirgoog env deer achaalluulah
dotenv.config({path: './config/config.env'})

connectDB();
//Router oruulj ireh 
const categoriesRoutes = require("./routes/categories")



const app = express();




app.use(logger);
app.use(morgan("dev"))
app.use("/",categoriesRoutes);

app.listen(
    process.env.PORT, 
    console.log(`hello express ${process.env.PORT}   deer aslaa `));
