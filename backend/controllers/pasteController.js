
import Paste from "../models/Paste.js"

export const getPaste = async (req,res) => {
    try{
        const pastes = await Paste.find().sort({ createdAt : -1 });
        res.json(pastes);
    } catch(err) {
        res.status(500).json({ error :"Server error" })
    }
};

export const createPaste = async (req,res) => {
    try{
        const paste = new Paste(req.body);
        await paste.save();
        res.json(paste);
    } catch(err){
        res.status(400).json({ error : "err.message" });
    }
};

export const updatePaste = async (req,res) => {
    try{
        const paste = await Paste.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(paste);
    } catch(err){
        res.status(400).json({ error:err.message });
    }
}

export const deletePaste = async (req,res) => {
    try{
        await Paste.findByIdAndDelete(req.params.id);
        res.json({message : "Paste Deleted"});
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
}