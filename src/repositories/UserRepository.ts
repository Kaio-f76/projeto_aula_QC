import { User } from "../models/User";
import { openDb } from "../database";

export class UserRepository {
    async getAll(): Promise<User[]> {
        const db = await openDb();
        return db.all<User[]>("SELECT * FROM users");
    }

    async getById(id: number): Promise<User | undefined> {
        const db = await openDb();
        return db.get<User>("SELECT * FROM users WHERE id = ?", id);
    }

    async create(user: User): Promise<User> {
        const db = await openDb();
        const result = await db.run(
            "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
            user.name,
            user.email,
            user.age
        );
        return { id: result.lastID, ...user };
    }

    async update(id: number, user: Partial<User>): Promise<User | undefined> {
        const db = await openDb();
        const existing = await this.getById(id);
        if (!existing) return undefined;

        const updated = {
            ...existing,
            ...user,
        };

        await db.run(
            "UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?",
            updated.name,
            updated.email,
            updated.age, id);
        return updated;
    }

    async delete(id: number): Promise<boolean> {
        const db = await openDb();
        const result = await db.run("DELETE FROM users WHERE id = ?", id);
        return (result.changes ?? 0) > 0;
    }


    async existsEmail(email: string): Promise<boolean> {
        const db = await openDb();
        const user = await db.get<User>("SELECT * FROM users WHERE email = ?", email);
        return !!user;
    }
}
