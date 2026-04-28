const express = require("express");
require('dotenv').config()
const app = express();


const port = process.env.PORT || 3000

const { htmlRoutes, userRoutes } = require("./routes");

app.use(express.json());
app.use("/", htmlRoutes);
app.use("/api", userRoutes);

app.use((req, res) => {
  res.send("<h1>Error Page</h1>");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
