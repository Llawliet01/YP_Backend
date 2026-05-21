import mongoose from 'mongoose';
import {DB_NAME} from "../constants.js";

const conncectToDB = async () => {
  try {
    const connection = await mongoose.connect(`${process.env.MONGODB_URI}`, {dbName: DB_NAME,});

    console.log(`Connected to MongoDB: ${connection.connection.host}`);
  } 
    
    catch (error) {
    console.error('Error connecting to MongoDB:', error);
  };
}

export default conncectToDB;