const Todo = require('../models/Todo')
const auditLogger = require('../utils/auditLogger');
exports.getTodo = async (req,res,next) =>{
    try{
       const data = await Todo.find(); //{ user: req.user._id }
       res.status(200).json(data);
    }catch(err){
        next(err);
        }

}

exports.getTodoById = async (req,res,next) =>{
    try {
        const data = await Todo.findById({ _id: req.params.id, user: req.user._id });
        if (!data) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(data);
    } catch (err) {
        next(err);
    }
}

exports.createTodo = async (req, res, next) => {
    try {
        const { task, completed } = req.body;

        const data = await Todo.create({
            task,
            completed: completed ?? false,
            user: req.user._id,
        });

        res.status(201).json(data);
    } catch (err) {
        next(err);
    }
};

exports.editTodo = async(req,res,next) =>{
    try {
        const data = await Todo.findByIdAndUpdate({ _id: req.params.id, 
            user: req.user._id }, req.body, {
            new: true,
            runValidators: true,
        });
        if (!data) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(data);
    } catch (err) {
        next(err);
    }
}

exports.deleteTodo = async(req,res,next) =>{
    try{
    const data = await Todo.findByIdAndDelete({ _id: req.params.id, user: req.user._id });
    if (!data) {
        auditLogger.warn({
            userId:req.user._id,
            action:'delete_todo',
            resourceId:req.params.id,
            status:'failed',
        })
        auditLogger.info({
            userId:req.user._id,
            action:'delete_todo',
            resourceId:data._id,
            status:'success',
        });
        res.status(200).json({ message: 'Task deleted Successfully' });
    }
    res.status(204).end();
}catch(err){
    next(err);
}

}