import {Exclude, Expose} from 'class-transformer'
import { Flores } from './enum/enum'

export class UserDTO {
    @Expose()
    name!: string;

    @Expose()
    edad!: number;

    floresfav!: Flores;
}