const mongoose = require('mongoose');

//TODO - Create Note Schema here having fields
//      - noteTitle
//      - noteDescription
//      - priority (Value can be HIGH, LOW or MEDUIM)
//      - dateAdded
//      - dateUpdated

const NoteSchema = new mongoose.Schema(
    {
        noteTitle: {
            type: String,
            required : [true, 'notTitle is required'],
            trim: true,
            minlength: [1, 'noteTitle can not be empty']
        },
        noteDescription : {
            type: String,
            default: '',
        },
        priority: {
            type: String,
            enum:['HIGH', 'MEDIUM','LOW'],
            default: 'LOW'
        },
        dateAdded: {
            type: Date,
            default: Date.now
        },
        dateUpdated: {
            type: Date,
            default: Date.now
        }
    },
    {versionKey : false}
        
)

module.exports = mongoose.model('note', NoteSchema)