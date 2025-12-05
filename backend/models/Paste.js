import mongoose  from "mongoose";

const pasteSchema = new mongoose.Schema({
    _id:{type:String},
    title : {type : String , required:true},
    content : {type : String , required:true},
    createdAt : {type:Date , default : Date.now},
    isShared : {type : Boolean , default : false}
})

export default mongoose.model("Paste" , pasteSchema)