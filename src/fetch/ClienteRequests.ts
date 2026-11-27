
import type ClienteDTO from "../dto/ClienteDTO";

const url = "http://localhost:3333/api/clientes";

class ClienteRequests {
    private obterToken(): string {
        const usuarioLogado = localStorage.getItem("usuarioLogado");

        if (!usuarioLogado) {
            return "";
        }

        const dados = JSON.parse(usuarioLogado);
        return dados.token;
    }

    async listar() {
        try {
            const resposta = await fetch(url, {
                headers: {
                    Authorization: `Bearer ${this.obterToken()}`
                }
            });

            if (!resposta.ok) {
                return null;
            }

            return await resposta.json();
        } catch (erro) {
            console.error(`Erro ao listar clientes: ${erro}`);
            return null;
        }
    }

    async buscar(termo: string) {
        try {
            const resposta = await fetch(
                `${url}/buscar?termo=${encodeURIComponent(termo)}`,
                {
                    headers: {
                        Authorization: `Bearer ${this.obterToken()}`
                    }
                }
            );

            if (!resposta.ok) {
                return null;
            }

            return await resposta.json();
        } catch (erro) {
            console.error(`Erro ao buscar clientes: ${erro}`);
            return null;
        }
    }

    async cadastrar(cliente: ClienteDTO) {
        try {
            const resposta = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${this.obterToken()}`
                },
                body: JSON.stringify(cliente)
            });

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao cadastrar cliente: ${erro}`);
            return false;
        }
    }

    async editar(id: number, cliente: ClienteDTO) {
        try {
            const resposta = await fetch(`${url}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${this.obterToken()}`
                },
                body: JSON.stringify(cliente)
            });

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao editar cliente: ${erro}`);
            return false;
        }
    }

    async excluir(id: number) {
        try {
            const resposta = await fetch(`${url}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${this.obterToken()}`
                }
            });

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao excluir cliente: ${erro}`);
            return false;
        }
    }
}

export default new ClienteRequests();