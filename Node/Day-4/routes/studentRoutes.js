import express from 'express'


const studentRoutes = () => {

    const routes = express.Router()

    let arr = []

    routes.post("/", (res, req) => {

        const {name, age, mobile} = req.body

        const obj = {
            id: Date.now(),
            name, 
            age, 
            mobile
        }

        arr.push()

        res.status(201).json({msg: "Successfully Added"})
    })

    routes.get("/:id", (req, res) => {
        res.status(200).json({datas:arr})
    })

   routes.get("/:id",(req,res)=>{

    const {id} = req.params

    const datasget = arr.find((e)=>e.id==id)

    if(!datasget){
        res.status(404).json({msg:"No Data Found"})
        return
    }

    res.status(200).json({datasget})

})
    routes.delete("/:id",(req,res)=>{

    const {id} = req.params

    const datasget = arr.find((e)=>e.id==id)

    if(!datasget){
        res.status(404).json({msg:"No Data Found"})
        return
    }

    arr = arr.filter((e)=>e.id!=id)

    res.status(200).json({
        msg:"Successfully Deleted",
        datas:arr
    })

})

}

export default studentRoutes