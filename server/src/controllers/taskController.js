const Task = require('../models/task')
const addTask = async (req, res, next) => {
    try {
        const { title, description, taskDate, recurrent, recurrentPeriod, recurrentMonthDay, recurrentWeaklyDay } = req.body;


        let payload = {
            title: title,
            description: description,
            taskDate,
            recurrent,
            recurrentPeriod,
            recurrentMonthDay,
            recurrentWeaklyDay,
        }

        let task=await Task.create(payload)
        res.status(201).json({
            success:true,
            data:task,
            message:'Task added successfully'

        })


    } catch (error) {
        console.error('Error adding task', error)
        next(error)
    }
}

const getTask = async (req, res, next) => {
    try {

        let tasks = await Task.find()
        res.status(200).json({
            success: true,
            data: tasks,
            message: 'Tasks fetched successfully'
        })

    } catch (error) {
        console.error('Error getting task', error)
        next(error)
    }
}

module.exports = {
    addTask,
    getTask
}