const arr = [
    {id:1,name:"Arun",course:"MERN"},
    {id:2,name:"Vijay",course:"React"},
    {id:3,name:"Kumar",course:"Node"}
]

export const getStudentsData = (req, res) => {
    res.status(200).json({arr})
}

export const getById = (req, res) => {
    
    const {userid} = req.params

    const datasget = arr.find((e) => e.id === userid.id)

    if(!datasget) {
        res.status(404).json({msg: "No datas found"})
        return
    }
    res.status(200).json({datasget})
}

