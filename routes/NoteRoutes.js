const express = require('express');
const noteRoutes = express.Router();
const Note = require ('../models/NotesModel.js')

//TODO - Create a new Note
//http://mongoosejs.com/docs/api.html#document_Document-save
noteRoutes.post('/notes', async (req, res) => {

    try {
        const noteData = req.body.content ?? req.body 
        if(!noteData?.noteTitle){
            return res.status(400).json({message : 'noteTitle is required'})
        }
        const newNote = await Note.create(noteData)
        return res.status(201).json({
            message : 'Note created',
            data : newNote
        })
    } catch (error) {
        return res.status(500).json({message: error.message})
    }

});

//TODO - Retrieve all Notes
//http://mongoosejs.com/docs/api.html#find_find
noteRoutes.get('/notes', async (req, res) => {
  try {
    const notes = await Note.find().sort({ dateUpdated: -1 });
    return res.status(200).json({
      count: notes.length,
      data: notes,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

//TODO - Retrieve a single Note with noteId
//http://mongoosejs.com/docs/api.html#findbyid_findById
noteRoutes.get('/notes/:noteId', async (req, res) => {
    try {
        const note = await Note.findById(req.params.noteId)

        if(!note) {
            return res.status(404).json({message : 'note not found'})
        }
        return res.status(200).json({data: note})
    } catch (error) {
        return res.status(400).json({message: 'invalid id'})
    }
});

//TODO - Update a Note with noteId
//http://mongoosejs.com/docs/api.html#findbyidandupdate_findByIdAndUpdate
noteRoutes.put('/notes/:noteId',async (req, res) => {
   try {
    const noteData = req.body.content ?? req.body
    const updateNote = await Note.findByIdAndUpdate(
        req.params.noteId,
        { ...noteData, dateUpdated: new Date()},
        {new: true, runValidators: true}
    )

    if(!updateNote) {
        return res.status(404).json({message: 'note not found'})
    }
    return res.status(200).json({
        message: 'note updated successfully',
        data: updateNote
    })
   } catch (error) {
    return res.status(400).json({message: error.message})
   }
});

//TODO - Delete a Note with noteId
//http://mongoosejs.com/docs/api.html#findbyidandremove_findByIdAndRemove
noteRoutes.delete('/notes/:noteId',async (req, res) => {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.noteId)
      if(!deleteNote) {
          return res.status(404).json({
              message: 'Note not found'
          }
        );
    }
    return res.status(200).json({message: 'note deleted successfully'})
  } catch (error) {
    return res.status(400).json({message: 'invalid id'})
  }
});

module.exports = noteRoutes;
