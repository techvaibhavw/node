import dotenv from 'dotenv';
import express from 'express'
import bootcampRouter from './routes/bootcamps.js';

dotenv.config()

const app = express();

const PORT = process.env.PORT;

app.use('/api/v1/bootcamps', bootcampRouter)

app.listen(PORT, console.log(`Server running at ${process.env.NODE_ENV} and port ${PORT}`))