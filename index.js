import express from "express";
import mongoConnection from "./Db.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import cors from 'cors'
const app = express();

//middleware
app.use(express.json())
app.use(cors())

mongoConnection();

app.get('/test',(req,res)=>{
    res.send("Hello I am Backend")
})

const Port=7000;

app.use('/expense',expenseRoutes)

app.listen(Port,()=>{
    console.log("Backend Is Running in Port"+Port)
})