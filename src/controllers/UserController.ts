import { Request, Response } from "express";
import { UserService } from "../services/UserService";

const service = new UserService();

export class UserController {
    static async getAll(req: Request, res: Response) {
        try {
            const users = await service.getAllUsers();
            res.json(users);
        } catch (err: any) {
            res.status(500).json({ message: err.message });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const user = await service.getUserById(Number(req.params.id));
            res.json({ data: user }); // <-- agora bate com o frontend
        } catch (err: any) {
            res.status(404).json({ message: err.message });
        }
    }


    static async create(req: Request, res: Response) {
        try {
            const user = await service.createUser(req.body);
            res.status(201).json({ message: "Usuário cadastrado com sucesso!", user });
        } catch (err: any) {
            res.status(400).json({ message: err.message });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const user = await service.updateUser(Number(req.params.id), req.body);
            res.json({ message: "Usuário atualizado com sucesso!", user });
        } catch (err: any) {
            res.status(404).json({ message: err.message });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            await service.deleteUser(Number(req.params.id));
            res.json({ message: "Usuário excluído com sucesso!" });
        } catch (err: any) {
            res.status(404).json({ message: err.message });
        }
    }

}
