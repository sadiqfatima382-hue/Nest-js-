import { number } from "joi";
import { text } from "stream/consumers";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../auth/entities/auth.entity.js";
import { ManyToOne } from "typeorm/browser";
@Entity()
export class Post {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ length: 50 })
    title: string;
    @Column({ type: "text" })
    content: string;
    @ManyToOne(()=>User,(user)=> user.Posts)
    authorName: User;
    @CreateDateColumn()
    createdAt: Date;
    @UpdateDateColumn()
    updatedDate: Date
}

