const mongoose=require('mongoose')

const taskSchema=new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    taskDate: {
        type: Date,
        required: true
    },
    recurrent: {
        type: Boolean,
        default: false
    },
    recurrentPeriod: {
        type: String,
        enum: ['weekly', 'monthly'],
        default: null
    },
    recurrentMonthDay: {
        type: String,
        default: null
    },
    recurrentWeaklyDay: {
        type: String,
        default: null
    }
})

module.exports=mongoose.model('Task',taskSchema)