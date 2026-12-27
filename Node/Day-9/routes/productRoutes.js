import express from 'express'
import { addProducts, getProducts, updateProducts, deleteProducts } from '../controllers/productControllers.js'

const productRoutes = express.Router()

productRoutes.post("/add",addProducts)
productRoutes.get("/getdata",getProducts)
productRoutes.put("/update/:id",updateProducts)
productRoutes.delete("/delete/:id",deleteProducts)

export default productRoutes