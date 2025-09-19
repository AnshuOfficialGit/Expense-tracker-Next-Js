import mongoose, { models } from "mongoose";
import bcrypt from 'bcryptjs';
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        default: null,
    },
    email: {
        type: String,
        default: null,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        default: null,
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: 'active'
    },
    token: {
        type: String,
        default: null
    },
}, {
    timestamps: true,
    "createdAt": "created_at",
    "updatedAt": 'updated_at',
});
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next(); // only hash if password changed
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err: any) {
        next(err);
    }
});
userSchema.methods.comparePassword = async function (candidatePassword: any) {
    return bcrypt.compare(candidatePassword, this.password);
};
const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
