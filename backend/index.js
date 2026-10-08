import express from 'express'
import userRoutes from './user/routes/user.route.js'
import { AppDataSource } from './config/db.config.js'


const app = express()
const port = process.env.DBPORT || 3000

app.use(express.json())

//create - read - update - delete
//post - pet - put - delete
app.get('/', (req, res ) => {
    res.send('Wenaaaas')
}) 

app.use('/users', userRoutes)

app.listen(port, () => (
    console.log('Servidor Comiendo Espaguetis :3') 
))

AppDataSource.initialize()