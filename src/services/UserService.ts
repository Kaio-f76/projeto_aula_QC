import { User } from "../models/User";
import { UserRepository } from "../repositories/UserRepository";

export class UserService {
    private repo = new UserRepository();

    async getAllUsers(): Promise<{ data: User[]; count: number }> {
        const users = await this.repo.getAll();
        return { data: users, count: users.length };
    }

    async getUserById(id: number): Promise<User> {
        const user = await this.repo.getById(id);
        if (!user) throw new Error("Usuário não encontrado");
        return user;
    }

    async createUser(user: User): Promise<User> {
        const emailExists = await this.repo.existsEmail(user.email);
        if (emailExists) throw new Error("Email já cadastrado");
        return this.repo.create(user);
    }

    async updateUser(id: number, user: Partial<User>): Promise<User> {
        const updated = await this.repo.update(id, user);
        if (!updated) throw new Error("Usuário não encontrado");
        return updated;
    }

    async deleteUser(id: number): Promise<void> {
        const deleted = await this.repo.delete(id);
        if (!deleted) throw new Error("Usuário não encontrado");
    }
}
