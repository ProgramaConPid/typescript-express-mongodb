const express = require("express")
const dotenv = require("dotenv")
const mongodb = require("../services/db.connection")

const app = express()
dotenv.config()

app.use(express.json())

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
  mongodb()
})