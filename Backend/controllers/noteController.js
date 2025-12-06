import Note from "../models/note.js";

let ioGlobal;
export const setIO = (ioInstance) => { ioGlobal = ioInstance };

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await Note.create({
      title,
      content,
      user: req.user.id
    });

    // Emit Socket.IO event
    ioGlobal.emit("newNote", {
      user: req.user.name,
      title
    });

    res.json(note);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// GET NOTES
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
