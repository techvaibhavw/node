import BootcampModel from "../models/BootcampModel.js";

const todos = [
    { id: 1, title: 'to study', completed: false},
    { id: 2, title: 'to go to gym', completed: true}
]


export const getAllBootcamps = async (req, res, next) => {
    try {
        const bootcamps = await BootcampModel.find();
        if(bootcamps) {
res.status(200).send({
        success: true,
        data: bootcamps
    })
        }
    } catch (err) {
        next(err);
    }
}

export const getBootcamp = async (req, res, next) => {
    const id = Number(req.params.id);
    try {
        const bootCampById = await BootcampModel.findById(id);
        if(bootCampById) {
            res.status(200).send({
        success: true,
        data: bootCampById
    })
        }
    } catch (err) {
        next(err);
    }
}

export const addBootcamp = async (req, res, next) => {
    const id = todos.length + 1;
    const title = req.body.title;
    const addTodo = await BootcampModel.create({ title })
    todos.push({id, title, completed: false})
    res.status(200).send({
        success: true,
        data: addTodo
    })
}

export const updateBootcamp = (req, res, next) => {
    const id = Number(req.params.id);
    const title = req.body.title;
    const completed = req.body.completed ?? false;
    res.status(200).send({
        success: true,
        data: todos.map((todo) => {
            if(todo.id === id) {
                return {
                    id, title, completed
                }
            } return todo
        })
    })
}

export const deleteBootcamp = (req, res, next) => {
    const id = Number(req.params.id);
    res.status(200).send({
        success: true,
        data: todos.filter((todo) => todo.id !== id)
    })
}