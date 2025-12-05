import express from 'express';

import {
    getPaste,
    createPaste,
    updatePaste,
    deletePaste
} from "../controllers/pasteController.js";

const router = express.Router();

router.get('/' ,getPaste);
router.post('/', createPaste);
router.put('/:id' , updatePaste);
router.delete('/:id' , deletePaste);

export default router;