const mongoose = require('mongoose')

const exerciseSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: true
    },
    sets: {
        type: Number, 
        required: true
    },
    reps: {
        type: Number,
        required: true
    },
    weight: {
        type: Number
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
    


}, {timestamps: true})

const workoutSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,

    },
    category: {
        type: String,
        enum: ['Strength', 'Cardio', 'Flexibility', 'Endurance','body composition', 'Other']
    },

    note: {
        type: String,
    },
    owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
},

exercises: [exerciseSchema],


}, { timestamps: true })


const Workout = mongoose.model('Workout', workoutSchema)

module.exports = Workout