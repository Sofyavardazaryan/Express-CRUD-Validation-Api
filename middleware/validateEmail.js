const validateEmail = (req, res, next) => {
  const { email } = req.body;
  const { users } = res.locals;

  if (!email) {
    return res.status(400).send("Email is required");
  }
  const existingUser = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );
  if (existingUser) {
    return res.status(400).send("Email already exists");
  }
  next();
};

module.exports = validateEmail;
