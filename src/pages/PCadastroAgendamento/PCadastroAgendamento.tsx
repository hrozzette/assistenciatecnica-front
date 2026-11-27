
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navegacao from "../../components/Navegacao/Navegacao";
import ClienteRequests from "../../fetch/ClienteRequests";
import EquipamentoRequests from "../../fetch/EquipamentoRequests";
import AgendamentoRequests from "../../fetch/AgendamentoRequests";
import "./PCadastroAgendamento.css";

interface Cliente {
    id_cliente: number;
    nome: string;
}

interface Equipamento {
    id_equipamento: number;
    id_cliente: number;
    nome: string;
    marca: string;
    modelo: string;
}

interface Agendamento {
    id_agendamento: number;
    id_equipamento: number;
    data_agendamento: string;
}

function PCadastroAgendamento() {
    const location = useLocation();
    const navigate = useNavigate();

    const agendamentoEdicao: Agendamento | undefined = location.state?.agendamento;

    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [equipamentos, setEquipamentos] = useState<Equipamento[]>([]);
    const [idCliente, setIdCliente] = useState(0);
    const [idEquipamento, setIdEquipamento] = useState(0);
    const [data, setData] = useState("");

    useEffect(() => {
        const carregarDados = async () => {
            const [dadosClientes, dadosEquipamentos] = await Promise.all([
                ClienteRequests.listar(),
                EquipamentoRequests.listar()
            ]);

            setClientes(dadosClientes);
            setEquipamentos(dadosEquipamentos);

            if (agendamentoEdicao) {
                const equipamento = dadosEquipamentos.find(
                    (item: Equipamento) => item.id_equipamento === agendamentoEdicao.id_equipamento
                );

                if (equipamento) {
                    setIdCliente(equipamento.id_cliente);
                    setIdEquipamento(equipamento.id_equipamento);
                }

                const dataAgendamento = new Date(agendamentoEdicao.data_agendamento);
                const ajustar = (numero: number) => String(numero).padStart(2, "0");

                setData(
                    `${dataAgendamento.getFullYear()}-${ajustar(dataAgendamento.getMonth() + 1)}-${ajustar(dataAgendamento.getDate())}T${ajustar(dataAgendamento.getHours())}:${ajustar(dataAgendamento.getMinutes())}`
                );
            }
        };

        carregarDados();
    }, []);

    const salvar = async () => {
        if (!idCliente || !idEquipamento || !data) {
            alert("Selecione um cliente, um equipamento e informe a data e o horário.");
            return;
        }

        let sucesso: boolean;

        if (agendamentoEdicao) {
            sucesso = await AgendamentoRequests.editar(
                agendamentoEdicao.id_agendamento,
                idEquipamento,
                data
            );
        } else {
            sucesso = await AgendamentoRequests.cadastrar(idEquipamento, data);
        }

        if (sucesso) {
            alert(agendamentoEdicao
                ? "Agendamento atualizado com sucesso!"
                : "Agendamento cadastrado com sucesso!"
            );

            navigate("/agendamentos");
        } else {
            alert(agendamentoEdicao
                ? "Não foi possível atualizar o agendamento."
                : "Não foi possível cadastrar o agendamento."
            );
        }
    };

    const equipamentosDoCliente = equipamentos.filter(
        (equipamento) => equipamento.id_cliente === idCliente
    );

    return (
        <main className="pagina-cadastro-agendamento">
            <Navegacao />

            <section className="cadastro-agendamento-conteudo">
                <div className="cadastro-agendamento-cabecalho">
                    <h1>
                        {agendamentoEdicao ? "Editar agendamento" : "Cadastrar agendamento"}
                    </h1>

                    <p>
                        {agendamentoEdicao
                            ? "Altere os dados do agendamento."
                            : "Preencha os dados para realizar um novo agendamento."}
                    </p>
                </div>

                <section className="form-agendamento-container">
                    <div className="form-agendamento">
                        <h2>Dados do agendamento</h2>

                        <div className="campos-agendamento">
                            <div className="campo-agendamento">
                                <label>Cliente</label>
                                <select
                                    value={idCliente}
                                    onChange={(e) => {
                                        setIdCliente(Number(e.target.value));
                                        setIdEquipamento(0);
                                    }}
                                >
                                    <option value={0}>Selecione um cliente</option>

                                    {clientes.map((cliente) => (
                                        <option
                                            key={cliente.id_cliente}
                                            value={cliente.id_cliente}
                                        >
                                            {cliente.nome}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="campo-agendamento">
                                <label>Equipamento</label>
                                <select
                                    value={idEquipamento}
                                    onChange={(e) => setIdEquipamento(Number(e.target.value))}
                                    disabled={!idCliente}
                                >
                                    <option value={0}>Selecione um equipamento</option>

                                    {equipamentosDoCliente.map((equipamento) => (
                                        <option
                                            key={equipamento.id_equipamento}
                                            value={equipamento.id_equipamento}
                                        >
                                            {equipamento.nome} - {equipamento.marca} {equipamento.modelo}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="campo-agendamento">
                                <label>Data e horário</label>
                                <input
                                    type="datetime-local"
                                    value={data}
                                    onChange={(e) => setData(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="botoes-form-agendamento">
                            <button onClick={() => navigate("/agendamentos")}>
                                Cancelar
                            </button>

                            <button onClick={salvar}>
                                {agendamentoEdicao ? "Salvar alterações" : "Cadastrar agendamento"}
                            </button>
                        </div>
                    </div>
                </section>
            </section>
        </main>
    );
}

export default PCadastroAgendamento;