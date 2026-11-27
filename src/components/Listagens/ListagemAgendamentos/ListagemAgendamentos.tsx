
import { useNavigate } from "react-router-dom";
import "./ListagemAgendamentos.css";

interface Agendamento {
    id_agendamento: number;
    id_equipamento: number;
    data_agendamento: string;
    nome_equipamento: string;
    marca: string;
    modelo: string;
    nome_cliente: string;
}

interface Props {
    agendamentos: Agendamento[];
    aoExcluir: (id: number) => void;
}

function ListagemAgendamentos({ agendamentos, aoExcluir }: Props) {
    const navigate = useNavigate();

    const formatarData = (valor: string) => {
        return new Date(valor).toLocaleString("pt-BR");
    };

    const editar = (agendamento: Agendamento) => {
        navigate(`/agendamentos/editar/${agendamento.id_agendamento}`, {
            state: { agendamento }
        });
    };

    const excluir = (id: number) => {
        if (confirm("Deseja realmente excluir este agendamento?")) {
            aoExcluir(id);
        }
    };

    return (
        <section className="listagem-agendamentos">
            <h2>Agendamentos cadastrados</h2>

            <div className="tabela-agendamentos-container">
                <table>
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Equipamento</th>
                            <th>Marca</th>
                            <th>Modelo</th>
                            <th>Data e horário</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {agendamentos.map((agendamento) => (
                            <tr key={agendamento.id_agendamento}>
                                <td>{agendamento.nome_cliente}</td>
                                <td>{agendamento.nome_equipamento}</td>
                                <td>{agendamento.marca}</td>
                                <td>{agendamento.modelo}</td>
                                <td>{formatarData(agendamento.data_agendamento)}</td>
                                <td>
                                    <div className="acoes-agendamento">
                                        <button onClick={() => editar(agendamento)}>
                                            Editar
                                        </button>

                                        <button
                                            className="botao-cancelar-agendamento"
                                            onClick={() => excluir(agendamento.id_agendamento)}
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {agendamentos.length === 0 && (
                            <tr>
                                <td colSpan={6}>Nenhum agendamento encontrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default ListagemAgendamentos;