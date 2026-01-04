import { createExpense, displayData,singleView,deleteData, updateData } from "../controller/ExpenseController.js";
import express from "express";



//instance
const router=express.Router();

//routes
//instance.httpMethod('path',handlerfunction)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView/:id',singleView);
router.delete('/deletedata/:id',deleteData);
router.put('/updatedata/:id',updateData);

export default router;

