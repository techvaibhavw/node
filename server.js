import dotenv from 'dotenv';
import express from 'express'
import bootcampRouter from './routes/bootcamps.js';
import { connectDB } from './db.js';
import errorHandler from './middlewares/errorHandler.js';

dotenv.config()

connectDB()

const app = express();

const PORT = process.env.PORT;

app.use('/api/v1/bootcamps', bootcampRouter)

app.use(errorHandler);

app.listen(PORT, console.log(`Server running at ${process.env.NODE_ENV} and port ${PORT}`))