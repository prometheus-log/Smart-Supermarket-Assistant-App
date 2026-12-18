function notfound(request , response){
    response.status(404).json({
        error:   
        {    code:"NOT_FOUND",
            message:`Route ${request.method} ${request.originalUrl} not found`
        }, 
    });
}

function errorHandler(err,request,response,next){
    console.error(err.message);

    response.status(500).json({
        error:{
            code:"SERVER_ERROR",
            message:`Something went wrong!`,
        },
    });
}

module.exports = { notfound , errorHandler};