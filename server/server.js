
const express=require('express')
require('dotenv').config()
const app=require('../server/src/app')
const connectDB=require('./config/db')

connectDB()





const port=process.env.PORT

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})