import productModels from "../models/productModels.js"

export const addProducts = async (req,res)=>{

    try {

        const {productname,price,category,stock,rating} = req.body

        if(!productname || !price || !category || !stock || !rating){
            res.status(404).json({msg:"Please Fill All Details"})
            return
        }

        const adding = await productModels.create({
            productname,
            price,
            category,
            stock,
            rating
        })

        res.status(201).json({msg:"Product Successfully Added"})

    } catch (error) {

        console.log('error',error);

        res.status(500).json({msg:"Internal Error"})

    }
}