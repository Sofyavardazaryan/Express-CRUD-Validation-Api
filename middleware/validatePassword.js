const validatePassword = (req, res, next) => {
  const { password, confirmPassword } = req.body;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (!passwordRegex.test(password)) {
    return res
      .status(400)
      .send(
        "Password",
      );
  }
  if (password !== confirmPassword) {
    return res.status(400).send("Passwords do not match");
  }

  next();
};

module.exports = validatePassword;
