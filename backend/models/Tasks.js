const { default: mongoose } = require("mongoose");

const taskSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    title: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
    },
    category: {
        type: String,
        enum: ['work', 'personal', 'study'],
    },
    time: {
        type: Date,
        required: true,
        default: () => new Date().toISOString()
    }
},{timestamps: true});

const Task= mongoose.model('Task', taskSchema);

module.exports = Task;