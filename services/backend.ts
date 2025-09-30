const express = require("express")
const dotenv = require("dotenv")
const mongodb = require("../services/db.connection")
const moviesRoutes = require("./routes/movies.routes")
const cors = require("cors")

const app = express()
dotenv.config()

app.use(cors())
app.use('/movies', moviesRoutes) 
app.use(express.json())

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
  mongodb()
})