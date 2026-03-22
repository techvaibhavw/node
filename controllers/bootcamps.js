const todos = [
    { id: 1, title: 'to study', completed: false},
    { id: 2, title: 'to go to gym', completed: true}
]


export const getAllBootcamps = (req, res, next) => {
    res.status(200).send({
        success: true,
        data: todos
    })
}

export const getBootcamp = (req, res, next) => {
    const id = Number(req.params.id);
    res.status(200).send({
        success: true,
        data: todos.filter((todo) => todo.id === id)
    })
}

export const addBootcamp = (req, res, next) => {
    const id = Number(req.params.id);
    const title = req.body.title;
    todos.push({id, title, completed: false})
    res.status(200).send({
        success: true,
        data: todos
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