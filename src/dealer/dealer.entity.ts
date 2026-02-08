import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Dealer {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ length: 100 })
    DealerName: string;
    @Column({ length: 200 })
    Location: string;
}