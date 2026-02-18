const express=require('express')

const router=express.Router()
const { addTask, getTask } = require('../controllers/taskController')

router.get('/',getTask)

router.post('/',addTask)




module.exports=router