// main entry point where we will run the server...
const express = require('express'); // express used to create rest APIs...
const morgan = require('morgan');// provides route's end point and the time in which the query got executed...
const colors = require('colors');// we'll be able to add colours to our console..like for example used red colour to display port issues..
const dotenv = require('dotenv');// provides environmental variables and all the confidential data is stored in this file...
const connectDB = require("./config/db");

// dotenv config
dotenv.config();


// mongo DB connection

connectDB();

// rest api objects

const app = express()

// middlewares objects

app.use(express.json());
app.use(morgan('dev'));

// routes
// user route
app.use("/api/v1/user", require("./routes/userRoutes"))
// admin route
app.use("/api/v1/admin", require("./routes/adminRoutes"))
// doctor route
app.use("/api/v1/doctor", require("./routes/doctorRoutes"))

// port
const port = process.env.PORT || 8080; // used environment variable as it'll be used when software is sent on production basis..There the available port will be used

// listening port
app.listen(port, () => {
    console.log(
        `Server Running in ${process.env.NODE_MODE} Mode on port ${process.env.PORT}`
            .bgCyan.white
    );
});

