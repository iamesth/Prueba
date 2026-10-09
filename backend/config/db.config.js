import 'dotenv/config'
import { DataSource } from 'typeorm'
import User from '../user/model/user.model.js'

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DBHOSTNAME,
    port: Number(process.env.DBPORT),
    password: process.env.DBPASS,
    username: process.env.DBUSERNAME,
    database: process.env.DBNAME,
    ssl: { rejectUnauthorized: false },
    synchronize: false,
    entities: [User]
})