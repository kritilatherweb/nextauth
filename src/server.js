import express from "express";
import movieRoutes from "./routes/movieRoutes.js" ;
const app = express()

const PORT = 5001

app.get('/hello',(req,res)=>{
    res.json({message: "hello"})
})

const server = app.listen(PORT, ()=>{
    console.log(`Server running on PORT ${PORT}`);
})