import mongoose from "mongoose";
export const connectDB = async () => {
    try {
        // mongodb connection string
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`MongoDB connected: ${conn.connection.host}`)
    } catch (err) {
        console.error(`Error: ${err.message}`)
        process.exit(1);//1 code means exit with failure 0 means exit with success
    }
}