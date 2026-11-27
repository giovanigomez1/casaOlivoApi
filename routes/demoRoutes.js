import express from "express";
import * as demoController from '../controllers/demoController.js'

const router = express.Router()

router.get('/reset', demoController.resetDemo)

export default router