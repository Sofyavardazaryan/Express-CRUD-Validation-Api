const express = require("express");
const { readDB } = require("../middleware/readDB");
const fs = require("fs").promises;
const path = require("path");
const userRoutes = express.Router();
const validateName = require("../middleware/validateName");
const validateAge = require("../middleware/validateAge");
const validateEmail = require("../middleware/validateEmail");
const validatePassword = require("../middleware/validatePassword");

userRoutes.get("/users", readDB, (req, res) => {
  const { users } = res.locals;
  res.json(users);
});

userRoutes.post("/users", readDB, async (req, res) => {
  const { body } = req;
  const { users } = res.locals;
  users.push({ id: Date.now(), ...body });
  await fs.writeFile(
    path.join(__dirname, "db", "users.json"),
    JSON.stringify(users, null, 2),
  );
  res.send("ok");
});

userRoutes.put(
  "/users/:id",
  readDB,
  validateName,
  validateAge,
  validateEmail,
  validatePassword,

  async (req, res) => {
    const { users } = res.locals;
    const { id } = req.params;
    const { body } = req;

    const userIndex = users.findIndex((user) => user.id == id);
    if (userIndex === -1) {
      return res.status(404).send("User not found");
    }
    const { confirmPassword, ...userData } = body;
    users[userIndex] = {
      id: users[userIndex].id,
      ...userData,
    };
    await fs.writeFile(
      path.join(__dirname, "..", "db", "users.json"),
      JSON.stringify(users, null, 2),
    );

    res.status(200).send("User updated");
  },
);

userRoutes.patch("/users/:id", readDB, async (req, res) => {
  const { users } = res.locals;
  const { id } = req.params;
  const { body } = req;

  const user = users.find((u) => u.id == id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  Object.assign(user, body);
  await fs.writeFile(DB_PATH, JSON.stringify(users, null, 2));
  res.status(200).send("User patched");
});

userRoutes.delete("/:id", readDB, async (req, res) => {
  const { id } = req.params;
  const { users } = res.locals;
  const newUser = users.filter((user) => user.id !== +id);
  await fs.writeFile(
    path.join(__dirname, "db", "users.json"),
    JSON.stringify(newUser, null, 2),
  );
});

module.exports.userRoutes = userRoutes;
