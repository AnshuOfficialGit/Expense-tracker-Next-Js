import mongoose, { models } from "mongoose";
const userDetailsSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    mobile: {
        type: String,
        default: null,
    },

    profile_image: {
        type: String,
        default: null,
    },

}, {
    timestamps: true,
    "createdAt": "created_at",
    "updatedAt": 'updated_at',
});

const UserDetails = mongoose.models.UserDetails || mongoose.model("UserDetails", userDetailsSchema);
export default UserDetails;