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

export const getProducts = async (req,res)=>{

    try {

        const datas = await productModels.find()

        res.status(200).json({datas})

    } catch (error) {

        console.log('error',error);

        res.status(500).json({msg:"Internal Error"})

    }
}

export const updateProducts = async (req,res)=>{

    try {

        const {id} = req.params

        const updating = await productModels.findByIdAndUpdate(id,req.body,{new:true})

        if(!updating){
            res.status(404).json({msg:"Product Not Found"})
            return
        }

        res.status(200).json({msg:"Product Successfully Updated",updating})

    } catch (error) {

        console.log('error',error);

        res.status(500).json({msg:"Internal Error"})

    }
}

export const deleteProducts = async (req,res)=>{

    try {

        const {id} = req.params

        const deleting = await productModels.findByIdAndDelete(id)

        if(!deleting){
            res.status(404).json({msg:"Product Not Found"})
            return
        }

        res.status(200).json({msg:"Product Successfully Deleted"})

    } catch (error) {

        console.log('error',error);

        res.status(500).json({msg:"Internal Error"})

    }
}