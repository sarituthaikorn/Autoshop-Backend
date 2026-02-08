import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ length: 200 })
    firstname: string;
    @Column({ length: 200 })
    lastname: string;
    @Column({ length: 200 })
    email: string;
    @Column({ length: 10 })
    phone:string;
    @Column({ length: 200 })
    password: string;
    @Column({ length: 200 })
    rank: string;
}