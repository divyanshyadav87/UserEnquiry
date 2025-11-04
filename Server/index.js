let express = require('express');
let mongoose = require('mongoose');
let cors = require('cors');
require('dotenv').config();
let app = express();


app.use(express.json());
app.use(cors())

// Importing Routes
let enquiryRouter = require('./App/routes/web/enquiryRoutes');

// Using Routes
app.use('/api/website/enquiry', enquiryRouter);

mongoose.connect(process.env.DBURL).then(() => {
    console.log("Connected to DB");
    app.listen(process.env.PORT || 3000, () => {
        console.log("Server is running on port", process.env.PORT || 3000);
    });
}).catch((err) => {
    console.log("Error connecting to DB", err);
});