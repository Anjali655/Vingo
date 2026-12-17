import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Db connected successfully!")
    } catch (err) {
        console.log(`Error connecting database ${err}`)
    }
};

export default connectDb;