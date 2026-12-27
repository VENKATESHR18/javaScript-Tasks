import express from 'express'
import dotenv from 'dotenv'
import studentRoutes from '../Day-4/routes/studentRoutes'

dotenv.config()

const app = express()
app.use(express.json())
app.use("/api/students", studentRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server Runnig on https://localhost:{PORT}`)
})


