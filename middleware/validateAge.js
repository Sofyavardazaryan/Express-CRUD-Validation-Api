const validateAge = (req, res, next) => {
  const { age } = req.body;

  if (typeof age !== "number") {
    return res.status(400).send("Number");
  }
  if (age < 18 || age > 65) {
    return res.status(400).send("Age must be between 18 and 65");
  }
  next();
};

module.exports = validateAge;
