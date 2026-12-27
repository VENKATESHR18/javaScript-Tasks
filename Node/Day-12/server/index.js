
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import productRoutes from './routes/productRoutes.js'
import connectDB from './config/database.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())
app.use("/api/products",productRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server Runnig on https://localhost:{PORT}`)
})


