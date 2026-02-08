import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Car {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ length: 100 })
    model: string;
    @Column({ length: 100 })
    brand: string;
    @Column('decimal',{ precision: 10, scale: 0 })
    price: number;
    @Column({ length: 1000 })
    description: string;
    @Column({ length:1000})
    image: string;
}