const fs = require("fs").promises;
const path = require("path");

const readDB = async (req, res, next) => {
  const users = JSON.parse(
    await fs.readFile(path.join(__dirname, "..", "db", "users.json"), "utf-8"),
  );
  res.locals.users = users;
  next();
};

module.exports.readDB = readDB;
