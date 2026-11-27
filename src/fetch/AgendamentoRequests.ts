
const url = "http://localhost:3333/api/agendamentos";

class AgendamentoRequests {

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
            console.error(`Erro ao listar agendamentos: ${erro}`);
            return [];
        }
    }

    async cadastrar(id_equipamento: number, data_agendamento: string): Promise<boolean> {
        try {
            const resposta = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.token()}`
                },
                body: JSON.stringify({ id_equipamento, data_agendamento })
            });

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao cadastrar agendamento: ${erro}`);
            return false;
        }
    }

    async editar(id: number, id_equipamento: number, data_agendamento: string): Promise<boolean> {
        try {
            const resposta = await fetch(`${url}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.token()}`
                },
                body: JSON.stringify({ id_equipamento, data_agendamento })
            });

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao editar agendamento: ${erro}`);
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

            return resposta.ok;
        } catch (erro) {
            console.error(`Erro ao excluir agendamento: ${erro}`);
            return false;
        }
    }
}

export default new AgendamentoRequests();