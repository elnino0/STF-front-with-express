const ValidateRequestBodyMiddleware = (ajvInstance) => {
    return async (req, res, next) => {
        console.log("req -----  body",req.body);
        try {
            await ajvInstance(req.body);

            return next();
        } catch (err) {
            console.log("err -----  validate",err);
            return next(err);
        }
    };
};

module.exports = ValidateRequestBodyMiddleware;
