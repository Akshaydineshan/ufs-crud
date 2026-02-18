const express=require('express')
const cors=require('cors')
const app=express()

app.use(express.json())
app.use(cors())


const taskRouter=require('./routers/taskRouter')
app.use('/api/task',taskRouter)


app.use((err,req,res,next)=>{
    console.error('Error handling request', err)
    res.status(500).json({ message: 'Server error' })
})




module.exports=app