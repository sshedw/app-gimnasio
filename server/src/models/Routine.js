import mongoose from 'mongoose';

/* 
 * LEVEL 4 → SERIES DETAILS
 * Each set stores reps, weight, rest, and RIR (Reps In Reserve).
 */
const seriesSchema = new mongoose.Schema({
  number: { type: Number, required: true },
  repetitions: { type: Number, required: true },
  weight: { type: Number },
  restTime: { type: Number }, // in seconds
  rir: { type: Number } // reps in reserve (optional)
});


/*
 * LEVEL 3 → EXERCISE
 * Each exercise belongs to a muscle group and contains multiple sets.
 */
const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true },
  description: { type: String, trim: true },
  notes: { type: String, trim: true }, // general notes about the exercise
  series: [seriesSchema]
});


/*
 * LEVEL 2 → MUSCLE GROUP
 * Groups multiple exercises for a specific muscle or custom label.
 */
const muscleGroupSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true }, // ex: "Chest", "Back", "Pechugón"
  exercises: [exerciseSchema]
});


/*
 * LEVEL 1 → TRAINING DAY
 * Each day can have multiple muscle groups and optional activities.
 */
const daySchema = new mongoose.Schema({
  dayName: { type: String, required: true, trim: true }, // ex: "Monday"
  type: {
    type: String,
    enum: ['training', 'rest', 'active_rest'],
    default: 'training'
  },
  muscleGroups: [muscleGroupSchema],
  activities: [
    {
      name: { type: String },
      duration: { type: Number }, // in minutes
      intensity: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
      }
    }
  ]
});


/*
 * LEVEL 0 → FULL ROUTINE
 * Stores all days, user reference, and global progression settings.
 */
const routineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true // 🔹 fast lookup by user
    },
    name: { type: String, required: true, trim: true, index: true }, // ex: "Push/Pull/Legs Advanced"
    days: [daySchema],
    progressiveOverload: {
      enabled: { type: Boolean, default: false },
      increaseEveryWeeks: { type: Number, default: 4 },
      percentageIncrease: { type: Number, default: 2.5 }
    },
    startDate: { type: Date, default: Date.now },
    lastUpdate: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

/* 
 * ✅ INDEXES (optimized for performance)
 */

// Find routines fast by user + name
routineSchema.index({ user: 1, name: 1 });

// Sort by creation date
routineSchema.index({ createdAt: -1 });

// Query by day name (for dashboards)
routineSchema.index({ 'days.dayName': 1 });

// Query by muscle group name (for stats or filters)
routineSchema.index({ 'days.muscleGroups.name': 1 });

// Query by exercise name (to find a specific exercise)
routineSchema.index({ 'days.muscleGroups.exercises.name': 1 });


/*
 * ⚡ Benefits:
 * - Fast user-specific routine lookup
 * - Quick stats by muscle group or exercise
 * - Efficient sorting by date
 * - Scales well for thousands of users
 */

const Routine = mongoose.model('Routine', routineSchema);
export default Routine;
