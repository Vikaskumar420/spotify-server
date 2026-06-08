const express = require('express')
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.routes')
const musicRouter = require('./routes/music.routes')

// create server instance
const app = express()


// use middlewares
app.use(express.json())
app.use(cookieParser())


// create routes
app.use("/api/auth", authRouter)
app.use("/api/music", musicRouter)




module.exports = app;