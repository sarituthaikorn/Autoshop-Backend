import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export type ResehistoryStatus = 'pending' | 'confirmed' | 'returned' | 'cancelled';

@Entity('resehistory')
export class Resehistory {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'user_id', type: 'int' })
    userId: number;

    @Column({ name: 'car_id', type: 'int' })
    carId: number;

    @Column({
        name: 'status',
        type: 'enum',
        enum: ['pending', 'confirmed', 'returned', 'cancelled'],
        default: 'pending',
    })
    status: ResehistoryStatus;

    @Column({ name: 'pickupAt', type: 'datetime', nullable: true })
    pickupAt: Date | null;

    @Column({ name: 'returnAt', type: 'datetime', nullable: true })
    returnAt: Date | null;

    @CreateDateColumn({ name: 'createdAt', type: 'datetime', precision: 6, default: () => 'CURRENT_TIMESTAMP(6)' })
    createdAt: Date;

    @Column({ name: 'totalPrice', type: 'decimal', precision: 10, scale: 2, nullable: true })
    totalPrice: string | null;
}