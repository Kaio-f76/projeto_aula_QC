import request from "supertest";
import app from "../server"; // importa o express configurado
import { initDb } from "../database";

beforeAll(async () => {
    await initDb(); // inicializa o banco antes dos testes
});

describe("User API", () => {
    let createdUserId: number;

    it("deve criar um novo usuário", async () => {
        const res = await request(app)
            .post("/api/users")
            .send({ name: "Teste", email: "teste@example.com", password: "123456" });

        expect(res.status).toBe(201);
        expect(res.body.user).toHaveProperty("id");
        expect(res.body.user.name).toBe("Teste");
        createdUserId = res.body.user.id;
    });

    it("deve listar usuários", async () => {
        const res = await request(app).get("/api/users");
        expect(res.status).toBe(200);
        expect(res.body.data.length).toBeGreaterThan(0);
        expect(res.body.count).toBe(res.body.data.length);
    });

    it("deve buscar usuário por ID", async () => {
        const res = await request(app).get(`/api/users/${createdUserId}`);
        expect(res.status).toBe(200);
        expect(res.body.data.id).toBe(createdUserId);
        expect(res.body.data.name).toBe("Teste");
    });

    it("deve atualizar usuário", async () => {
        const res = await request(app)
            .put(`/api/users/${createdUserId}`)
            .send({ name: "Teste Atualizado", email: "teste@example.com", password: "654321" });

        expect(res.status).toBe(200);
        expect(res.body.user.name).toBe("Teste Atualizado");
    });

    it("deve excluir usuário", async () => {
        const res = await request(app).delete(`/api/users/${createdUserId}`);
        expect(res.status).toBe(200); // se você ajustou delete para retornar JSON
        expect(res.body.message).toBe("Usuário excluído com sucesso!");
    });

    it("deve retornar erro ao buscar usuário inexistente", async () => {
        const res = await request(app).get("/api/users/99999");
        expect(res.status).toBe(404);
        expect(res.body.message).toBe("Usuário não encontrado");
    });
});
