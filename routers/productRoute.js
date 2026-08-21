import express from 'express';
import { addproduct, getAllproduct } from "../controllers/productcontrollers.js";
import joi from 'joi'
import product from '../models/Products.js';
import { fileCheck } from '../middlewares/fileCheck.js';
import { adminCheck, userCheck } from '../middlewares/userCheck.js';
const router = express.Router()


router.route('/addproduct').post(userCheck,adminCheck, fileCheck, addproduct);
router.route('/').get(getAllproduct)

export default router;