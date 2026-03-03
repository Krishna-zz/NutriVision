import express from "express";
import cors from "cors";
import morgan from "morgan"


const app = express();

app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))




app.listen(3000, () => console.log("Server is running at port 3000"));