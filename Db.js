import mongoose from "mongoose";
const mongo_URL="mongodb+srv://nkn455339_db_user:Saturo-123@cluster0.d0v15su.mongodb.net/"

const mongoConnection =()=>{
    try {
        const connection = mongoose.connect(mongo_URL);
        console.log("Database Connected")
    } catch (error) {
        //console.log("Error In Database")
        console.log(error)
    }
}

export default mongoConnection;