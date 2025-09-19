import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectionString = process.env.MONGO_URI || "mongodb://localhost:27017/expense-tracker";
        await mongoose.connect(connectionString);
        console.log('Connected with Database');
    } catch (error) {
        console.log(error);
    }
}

export default connectDB;