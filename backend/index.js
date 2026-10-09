import 'dotenv/config'
import express from 'express'
import userRoutes from './user/routes/user.route.js'
import { AppDataSource } from './config/db.config.js'

const app = express()
const port = process.env.PORT || 3001

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Wenaaaas')
})

app.use('/users', userRoutes)

AppDataSource.initialize()
    .then(() => {
        console.log('Base de datos conectada')
        app.listen(port, () => {
            console.log('Servidor Comiendo Espaguetis :3')
        })
    })
    .catch((error) => console.log('Error al conectar la base de datos', error))