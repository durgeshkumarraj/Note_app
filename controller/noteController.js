const { json } = require("express");
const noteSchema= require("../model/noteSchema");

//?create note
exports.createNote=async(req,res)=>{
await noteSchema.create(req.body)
res.status(201)
.json({success:true,message:"Note successfully created"});
}

//? find note
exports.allNotes=async(req,res)=>{
let payload= await noteSchema.find()
res.status(200)
.json({success:true,message:"Note successfully fetches",payload});
};

//?single note find
exports.singleNote=async(req,res)=>{
let payload= await noteSchema.findOne({_id:req.params.id})
res.status(200)
.json({success:true,message:"Note successfully fetches",payload});
}

//?update Note
exports.updateNote=async(req,res)=>{
 await noteSchema.updateOne({_id:req.params.id},{$set:req.body})
res.status(200)
.json({success:true,message:"Note successfully updated"});
}

//? delete note
exports.deleteNote=async(req,res)=>{
await noteSchema.deleteOne({_id:req.params.id});
res.status(200)
.json({success:true,message:"Note successfully deleted"});
}




