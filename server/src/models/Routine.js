import mongoose, { mongo } from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    series: { type: Number, required: true },
    repetitions: { type: Number, required: true },
    weights: [{type: Number}] 
});

const daySchema = new mongoose.Schema({
    dayName: { type: String, required: true },
    muscleGroups: { type: String, required: true },
    exercises: [exerciseSchema]
});

const routineSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    days: [daySchema],
    progresiveOverload: {
        enabled: {
            type: Boolean, default: false
        },
        increaseEveryWeeks: { type: Number, default: 4},
        percentageIncrease: { type: Number, default: 2.5}
    },
    startDate: { type: Date, default: Date.now },
    lastUpdate: { type: Date, default: Date.now }
},{
    timestamps: true
});

const Routine = mongoose.model('Routine', routineSchema);

export default Routine;