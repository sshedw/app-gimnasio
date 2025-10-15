import mongoose, { mongo } from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    series: { type: Number, required: true },
    repetitions: { type: Number, required: true },
    weights: [{type: Number}] 
});

const activeRestActivitySchema = new mongoose.Schema({
    name: { type: String, required: true },
    duration : { type: Number, required: true },
    intensity: { type: String, enum: ['baja', 'media'], default: 'baja'}
});

const daySchema = new mongoose.Schema({
    dayName: { type: String, required: true },
    type: {
        type: String,
        enum: ['training', 'rest', 'active_rest'],
        default: 'training'
    },
    muscleGroups: { type: String },
    exercises: [exerciseSchema],
    activities: [activeRestActivitySchema]
});

const routineSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    days: [daySchema],
    progresiveOverload: {
        enabled: { type: Boolean, default: false },
        increaseEveryWeeks: { type: Number, default: 4},
        percentageIncrease: { type: Number, default: 2.5}
    },
    startDate: { type: Date, default: Date.now },
    lastUpdate: { type: Date, default: Date.now }
},{
    timestamps: true
});

routineSchema.index({user: 1});

const Routine = mongoose.model('Routine', routineSchema);

export default Routine;