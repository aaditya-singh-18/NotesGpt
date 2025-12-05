import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

const openai = new OpenAI({
    apiKey : process.env.OPENAI_API_KEY,
});

router.post('/', async (req,res) => {
    try{
        const { topic } = req.body;
        if(!topic){
            return res.status(400).json({ error: "Topic is required"});
        }
        const response = await openai.chat.completions.create({
            model : "gpt-4o-mini",
            messages : [
                {
                    role : "system" , content : "You are an expert note-taking assistant."
                },
                {
                    role : "user" , content : `create a detailed note for this topic: "${topic}"`
                },
            ],
            max_tokens : 500,
        });
        const aiNote = response.choices[0].message.content;

        res.json({ aiNote });
    }
    catch(err){
        console.error(err);
        res.status(500).json({ error : "AI generation failed" });
    }
})

export default router;