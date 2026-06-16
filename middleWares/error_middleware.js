const error_middleware = (err, req, res, next) => {
   const status = err.status || 500;
   const messsage = err.messsage || "Backend Error";
   const extraDetails = err.extraDetails || "Error from backend";

   return res.status(status).json({messsage,extraDetails})
};


export default error_middleware;
