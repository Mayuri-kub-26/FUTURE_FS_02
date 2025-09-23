const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
require('dotenv').config()
const connectDB = require('./config/db')
const router = require('./routes')


const app = express()
app.use(cors({
    origin : process.env.FRONTEND_URL,
    credentials : true
}))
app.use(express.json())
app.use(cookieParser())

app.use("/api",router)

const PORT = process.env.PORT || 8080

async function startServer(){
    if(process.env.SKIP_DB === 'true'){
        console.log('SKIP_DB is true — starting server without DB connection (dev mode)')
        app.listen(PORT,()=>{
            console.log('Server is running on port', PORT)
        })
        return
    }

    try{
        await connectDB()
        app.listen(PORT,()=>{
            console.log('Connected to DB')
            console.log('Server is running on port', PORT)
        })
    }catch(err){
        console.error('Failed to start server due to DB error:', err.message || err)
        // do not exit — let nodemon keep the process so developer can fix and it will restart
    }
}

startServer()
