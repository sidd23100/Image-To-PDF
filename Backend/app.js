import express from 'express'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(express.urlencoded({ extended : false }))
app.use(express.json())


app.use(express.json())

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`)
})


// Routes

import { router } from './Routes/routes.js'

app.use('/api', router)

