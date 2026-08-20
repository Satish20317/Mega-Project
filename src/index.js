//require('dotenv'),config({path: './env'})
import dotenv from "dotenv"
dotenv.config({
    path: './env'
})

import connectDB from "./db/index.js"
import { config } from "dotenv"





connectDB()
.then(() => {
    app.lissten(process.env.PORT || 8000 , () => {
        console.log(`Server is running at port : ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log("Mongodb connection failed !!! ",err)
})





// import express from "express"

// const app = express()

// (async ()=> {
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error",(error) => {
//             console.log("Error:".error);
//             throw error
//         })
//         app.listen(process.env.PORT, () => {
//             console.log(`App is listining on port ${process.env.PORT}`);
//         })
//     } catch (error) {
//         console.error("Error:", error)
//         throw error
//     }
// })()