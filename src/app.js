const express = require("express")
const notesModel = require("./models/notes.model")

const app = express();


app.use(express.json())

// post method

app.post("/notes",async (req , res)=>{
    const {title , author} = req.body

   const note = await notesModel.create({
        title,
        author
    })

    res.status(201).json({
        message : "note created successfully",
        note
    })
})


// get method

app.get("/notes", async (req,res)=>{

    const notes = await notesModel.find()

    res.status(200).json({
        message : "data fetched successfully",
        notes
    })

})

module.exports = app