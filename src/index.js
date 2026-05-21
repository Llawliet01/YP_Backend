import mongoose from 'mongoose';
import {DB_NAME} from "./constants.js";
import express from 'express';
import connectDB from './db/index.js';
import dotenv from "dotenv";

dotenv.config();

const app = express();

connectDB()

// (async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGODB_URI}`, {DB_NAME});
//     console.log('Connected to MongoDB');
//     app.on('error', (error) => {
//       console.error('Server error:', error);
//     });
//     app.listen(process.env.PORT || 3000, () => {
//       console.log(`Server is running on port ${process.env.PORT || 3000}`);
//     });
//   } catch (error) {
//     console.error('Error connecting to MongoDB:', error);
//   }
// })();