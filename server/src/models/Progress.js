import mongoose from "mongoose";

// === Level 4: Series progress details ===
const progressSeriesSchema = new mongoose.Schema({
  number: { type: Number, required: true },      // Serie #
  repetitions: { type: Number, required: true }, // Cuántas reps hizo
  weight: { type: Number },                      // Peso usado
  restTime: { type: Number },                    // Descanso en segundos
  rir: { type: Number }                          // RIR (reps in reserve)
});

// === Level 3: Exercise progress ===
const progressExerciseSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  series: [progressSeriesSchema]                 // Lista de series realizadas
});

// === Level 2: Muscle group progress ===
const progressMuscleGroupSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  exercises: [progressExerciseSchema]
});

// === Level 1: Day progress ===
const progressDaySchema = new mongoose.Schema({
  dayName: { type: String, required: true },
  muscleGroups: [progressMuscleGroupSchema],
  activities: [{
    name: { type: String },
    duration: { type: Number },
    intensity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' }
  }]
});

// === Level 0: Global progress ===
const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  routine: { type: mongoose.Schema.Types.ObjectId, ref: 'Routine', required: true },
  date: { type: Date, default: Date.now },
  days: [progressDaySchema]
}, { timestamps: true });

// === Indexes for performance ===
progressSchema.index({ user: 1 });
progressSchema.index({ routine: 1 });
progressSchema.index({ date: -1 });
progressSchema.index({ user: 1, routine: 1 });
progressSchema.index({ 'days.dayName': 1 });
progressSchema.index({ 'days.muscleGroups.name': 1 });
progressSchema.index({ 'days.muscleGroups.exercises.name': 1 });

const Progress = mongoose.model('Progress', progressSchema);
export default Progress;
