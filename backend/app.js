import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors())
app.use(express.json());


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("conectado a MongoDB");
    app.listen(PORT, () =>
      console.log(`servidor corriendo http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("error de conexion", error.message);
  }
};

connectDB();