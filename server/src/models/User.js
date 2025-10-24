import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true
    }, 
    email: {
        type: String,
        required: true, 
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    height: {
        type: Number
    }, 
    weight: {
        type: Number
    },
    gender: {
        type: String
    },
    role: {
        type: String,
        enum: ['user', 'mod', 'admin', 'owner'], default: 'user'
    },
    avatar: {
        type: String
    }
    },{timestamps: true}
);

userSchema.pre('save', async function (next)  {
    if(!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(13);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
}

export default mongoose.model('User', userSchema);