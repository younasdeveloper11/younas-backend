const validator = (schema) => async (req, res, next) => {
  try {
    const parseBody = await schema.parseAsync(req.body);
    req.body = parseBody;
    next();
  } catch (err) {
    const status = 401;
    const extraDetails = err.errors[0].message;
    const message = "fill the input value properly";
    // console.log(error);
    // res.status(400).json({ message: message });
    
    const error = {
      status,
      message,
      extraDetails,
    };
    console.log(error);
    next(error);
    
  };
};

export default validator;
