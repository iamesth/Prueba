import {Entity, PrimaryGeneratedColumn, Column} from "typeorm"
import { Flores } from "../../enum/enum"

Entity('users')
export default class User {
    @PrimaryGeneratedColumn()
    id!: Number;

    @Column({type: 'varchar'})
    name!: string

    @Column({ type: 'varchar'})
    floresfav!: Flores

    @Column ({ type: 'varchar' , nullable: true})
    edad!: string

}