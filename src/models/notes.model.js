const mongoose = require("mongoose")

const notesSchema = new mongoose.Schema({
    title : String,
    author : String
})

const notesModel = mongoose.model("notes2",notesSchema);

module.exports = notesModel