import ErrorResponse from "../utils/errorResponse.js";

const errorHandler = (err, req, res, next) => {
    let error = {...err};
    console.log('error', err.stack, err.name, err.statusCode, req.params);

    if(err.name == 'CastError') {
        error = new ErrorResponse(`id with ${error.value} not found`, 404)
    }

    res.status(400).send({
        success: false,
        error: error.message || 'Server Error'
    })
}

export default errorHandler;