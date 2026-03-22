import express from 'express';
import { addBootcamp, deleteBootcamp, getAllBootcamps, getBootcamp, updateBootcamp } from '../controllers/bootcamps.js';

const bootcampRouter = express.Router();

bootcampRouter.use(express.json())


bootcampRouter.route('/')
.get(getAllBootcamps)
.post(addBootcamp);

bootcampRouter.route('/:id')
.get(getBootcamp)
.put(updateBootcamp)
.delete(deleteBootcamp)

export default bootcampRouter;