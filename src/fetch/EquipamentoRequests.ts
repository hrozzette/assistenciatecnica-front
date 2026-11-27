
import type EquipamentoDTO from "../dto/EquipamentoDTO";

const url = "http://localhost:3333/api/equipamentos";

class EquipamentoRequests {

    private token(): string {
        const usuario = localStorage.getItem("usuarioLogado");
        return usuario ? JSON.parse(usuario).token : "";
    }

    async listar(): Promise<any[]> {
        try {
            const resposta = await fetch(url, {
                headers: {
                    "Authorization": `Bearer ${this.token()}`
                }
            });

            if (!resposta.ok) {
                return [];
            }

            return await resposta.json();
        } catch (erro) {
            console.error(`Erro ao listar equipamentos: ${erro}`);
            return [];
        }
    }

    async cadastrar(equipamento: EquipamentoDTO): Promise<boolean> {
        try {
            const resposta = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.token()}`
                },
                body: JSON.stringify(equipamento)
            });

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao cadastrar equipamento: ${erro}`);
            return false;
        }
    }

    async editar(id: number, equipamento: EquipamentoDTO): Promise<boolean> {
        try {
            const resposta = await fetch(`${url}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.token()}`
                },
                body: JSON.stringify(equipamento)
            });

            const dados = await resposta.text();

            console.log("Status da edição:", resposta.status);
            console.log("Resposta da edição:", dados);

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao editar equipamento: ${erro}`);
            return false;
        }
    }

    async excluir(id: number): Promise<boolean> {
        try {
            const resposta = await fetch(`${url}/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${this.token()}`
                }
            });

            const dados = await resposta.text();

            console.log("Status da exclusão:", resposta.status);
            console.log("Resposta da exclusão:", dados);

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao excluir equipamento: ${erro}`);
            return false;
        }
    }
}

export default new EquipamentoRequests();