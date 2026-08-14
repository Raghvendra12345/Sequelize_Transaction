const express = require("express");

const userDB = require("./config/db");
const router=require('./routes/transactionRoutes')

const app = express();
const PORT = 4700;

app.get("/", (req, res) => {
  res.send("Hey working fine");
});

app.use(express.json())

app.use('/user',router)

userDB
  .sync({ force: true })
  .then(() => {
    app.listen(PORT, () => {
      console.log("server is connected successfully");
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
