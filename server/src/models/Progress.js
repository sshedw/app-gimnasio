import mongoose, { mongo } from "mongoose";

const progressExerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    series: { type: Number, required: true },
    repetitions: { type: Number, required: true },
    weights: [{ type: Number, required: true }]
});

const progressDaySchema = new mongoose.Schema({
    dayName: { type: String, required: true },
    exercises: [progressExerciseSchema],
    activities: [{
        name: { type: String },
        duration: { type: Number },
        intensity: { type: String, enum: ['baja', 'media'] } 
    }]
});

const progressSchema = new mongoose.Schema({
    user: { type:mongoose.Schema.Types.ObjectId, ref: 'User', required:true },
    routine: { type: mongoose.Schema.Types.ObjectId, ref: 'Routine', required:true },
    date: { type: Date, default: Date.now },
    days: [progressDaySchema]
},{ timestamps: true });

progressSchema.index({ user: 1 });          
progressSchema.index({ routine: 1 });           
progressSchema.index({ date: -1 });         
progressSchema.index({ user: 1, routine: 1 }); 

const Progress = mongoose.model('Progress', progressSchema);

export default Progress;