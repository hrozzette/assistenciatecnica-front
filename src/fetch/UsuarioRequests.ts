import type UsuarioDTO from "../dto/UsuarioDTO";

const url = "http://localhost:3333/api/login";

class UsuarioRequests {

    async login(usuario: UsuarioDTO): Promise<{
        token: string;
        usuario: {
            id_usuario: number;
            nome: string;
            email: string;
        };
    } | null> {

        try {
            const resposta = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(usuario)
            });

            if (!resposta.ok) {
                return null;
            }

            const dados = await resposta.json();

            return {
                token: dados.token,
                usuario: dados.usuario
            };

        } catch (erro) {
            console.error(`Erro ao realizar login: ${erro}`);
            return null;
        }
    }
}

export default new UsuarioRequests();