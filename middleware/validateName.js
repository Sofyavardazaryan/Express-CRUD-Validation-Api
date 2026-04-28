const validateName = (req, res, next) => {
  let { name } = req.body;

  if (!name) {
    return res.status(400).send("Name is required");
  }
  if (name.includes(" ")) {
    return res.status(400).send("No Space");
  }
  req.body.name =
    name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  next();
};

module.exports = validateName;