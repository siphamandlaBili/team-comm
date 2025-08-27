import mongoose from "mongoose";

const databaseConnection=async (uri)=>{
    try {
        await mongoose.connect(uri);
        console.log("connected");
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}

export default databaseConnection;