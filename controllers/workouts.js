const Workout = require('../models/workout')

const index = async (req, res) => {
    //sort does show the workout based on the date in descending order
    // mongo documentation: http://mongodb.com/docs/manual/reference/method/cursor.sort/
    const workouts = await Workout.find({ owner: req.session.user._id }).sort({ date: -1 })
    res.render('workouts/index.ejs', {
        title: 'My Workouts',
        workouts
    })
}

const newWorkout = (req, res) => {
    res.render('workouts/new.ejs', {
        title: 'Log New Workout'
    })
}

const createWorkout = async (req, res) => {
    req.body.owner = req.session.user._id
    const workout = await Workout.create(req.body)
    res.redirect(`/workouts/${workout._id}`)
}

const show = async (req, res) => {
    const workout = await Workout.findById(req.params.workoutId)
    if (!workout || !workout.owner.equals(req.session.user._id)) {
        return res.redirect('/workouts')
    }
    res.render('workouts/show.ejs', {
        title: workout.title,
        workout
    })
}

const addExercise = async (req, res) => {
    const workout = await Workout.findById(req.params.workoutId)
    if (!workout || !workout.owner.equals(req.session.user._id)) {
        return res.redirect('/workouts')
    }
    workout.exercises.push(req.body)
    await workout.save()
    res.redirect(`/workouts/${workout._id}`)
}


module.exports = {
    index,
    newWorkout,
    createWorkout,
    show,
    addExercise
}
