// const {Router}=require("express");
// const {createNote, singleNote, allNotes, updateNote, deleteNote}=require("../controller/noteController")
// const router= Router();

// router.post("/note",createNote);
// router.get("/note",allNotes);
// router.get("/note/:id",singleNote);
// router.put("/note/:id",updateNote);
// router.put("/note/:id",deleteNote);


// module.exports=router;

const { Router } = require("express");
const {
  createNote,
  singleNote,
  allNotes,
  updateNote,
  deleteNote
} = require("../controller/noteController");

const router = Router();

// CREATE NOTE
router.post("/note", createNote);

// GET ALL NOTES
router.get("/note", allNotes);

// GET SINGLE NOTE
router.get("/note/:id", singleNote);

// UPDATE NOTE
router.put("/note/:id", updateNote);

// DELETE NOTE ✅ FIXED
router.delete("/note/:id", deleteNote);

module.exports = router;
