import express from 'express'
import { addProducts } from '../controllers/productController.js'

const productRoutes = express.Router()

productRoutes.post("/add",addProducts)

export default productRoutes