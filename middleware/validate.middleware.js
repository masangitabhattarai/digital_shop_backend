const Joi = require('joi');

const schemas = {
  product: Joi.object({
    name: Joi.string().min(3).max(255).required(),
    price: Joi.number().positive().required(),
    stock: Joi.number().integer().min(0).default(0),
    image: Joi.string().allow('', null)
  })
};

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const msg = error.details.map(d => d.message).join(', ');
      return res.status(400).json({ message: msg });
    }
    next();
  };
};

module.exports = { validateRequest, schemas };