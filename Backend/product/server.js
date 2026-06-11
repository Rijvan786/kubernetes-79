import axios from "axios"
import express from  "express"
import morgan from "morgan"

const app=express()

app.use(express.json())
app.use(morgan("dev"))

app.get("/api/product",async(req,res)=>{
    const response=await axios.get("http://express-service/")

    res.send(response.data);
})

app.listen(8080,()=>{
    console.log(`Server is running on port 8080`);
})
 
