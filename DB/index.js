
const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;


app.get("/", (req, res) => {

    // throw new Error("abcdsjd")
    res.send("Server is started on PORT: 4000");
});


app.use("/",(err, req, res, next)=>{
    try{
        throw new Error("try to an make error")
    } catch(err){
        res.status(500).send("something went worng in server side")
    }
})


app.listen(PORT, () => {
    console.log(`Server is listen on ${PORT}`);
});


