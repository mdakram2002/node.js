
const mongoose = require("mongoose");
require("dotenv").config();

exports.connectDB = () => {
  mongoose
    .connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("Database Connection Established Successfully"))
    .catch((err) => {
      console.log("Database Connection Failed", err);
      process.exit(1);
    });

    const data = [
        {
            "firstName": "Akram",
            "lastName": "Shaikh",
            "City": "Supaul",
            "Profession": "Developer",
            "Employee_Id": "A88D",
        }
    ]


};
