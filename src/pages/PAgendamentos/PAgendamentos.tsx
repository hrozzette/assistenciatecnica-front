
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navegacao from "../../components/Navegacao/Navegacao";
import ListagemAgendamentos from "../../components/Listagens/ListagemAgendamentos/ListagemAgendamentos";
import AgendamentoRequests from "../../fetch/AgendamentoRequests";
import "./PAgendamentos.css";

interface Agendamento {
    id_agendamento: number;
    id_equipamento: number;
    data_agendamento: string;
    nome_equipamento: string;
    marca: string;
    modelo: string;
    nome_cliente: string;
}

function PAgendamentos() {
    const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
    const navigate = useNavigate();

    const carregarAgendamentos = async () => {
        const dados = await AgendamentoRequests.listar();

        if (dados) {
            setAgendamentos(dados);
        }
    };

    useEffect(() => {
        carregarAgendamentos();
    }, []);

    const excluir = async (id: number) => {
        const sucesso = await AgendamentoRequests.excluir(id);

        if (sucesso) {
            alert("Agendamento excluído com sucesso!");
            carregarAgendamentos();
        } else {
            alert("Não foi possível excluir o agendamento.");
        }
    };

    return (
        <main className="pagina-agendamentos">
            <Navegacao />

            <section className="agendamentos-conteudo">
                <div className="agendamentos-cabecalho">
                    <div>
                        <h1>Agendamentos</h1>
                        <p>Consulte e gerencie os agendamentos cadastrados.</p>
                    </div>

                    <button
                        className="botao-cadastrar-agendamento"
                        onClick={() => navigate("/agendamentos/cadastrar")}
                    >
                        + Cadastrar agendamento
                    </button>
                </div>

                <ListagemAgendamentos
                    agendamentos={agendamentos}
                    aoExcluir={excluir}
                />
            </section>
        </main>
    );
}

export default PAgendamentos;