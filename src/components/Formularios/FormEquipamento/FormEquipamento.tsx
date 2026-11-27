
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import type EquipamentoDTO from "../../../dto/EquipamentoDTO";
import ClienteRequests from "../../../fetch/ClienteRequests";
import EquipamentoRequests from "../../../fetch/EquipamentoRequests";
import "./FormEquipamento.css";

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
    numero_serie: string;
    nome_cliente: string;
}

interface Props {
    equipamentoEdicao?: Equipamento;
}

function FormEquipamento({ equipamentoEdicao }: Props) {
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [idCliente, setIdCliente] = useState("");
    const [nome, setNome] = useState("");
    const [marca, setMarca] = useState("");
    const [modelo, setModelo] = useState("");
    const [numeroSerie, setNumeroSerie] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const carregarClientes = async () => {
            const dados = await ClienteRequests.listar();

            if (dados) {
                setClientes(dados);
            }
        };

        carregarClientes();

        if (equipamentoEdicao) {
            setIdCliente(String(equipamentoEdicao.id_cliente));
            setNome(equipamentoEdicao.nome);
            setMarca(equipamentoEdicao.marca);
            setModelo(equipamentoEdicao.modelo);
            setNumeroSerie(equipamentoEdicao.numero_serie);
        }
    }, [equipamentoEdicao]);

    const salvar = async (e: FormEvent) => {
        e.preventDefault();

        if (
            !idCliente ||
            !nome.trim() ||
            !marca.trim() ||
            !modelo.trim() ||
            !numeroSerie.trim()
        ) {
            alert("Preencha todos os campos.");
            return;
        }

        const equipamento: EquipamentoDTO = {
            id_cliente: Number(idCliente),
            nome: nome.trim(),
            marca: marca.trim(),
            modelo: modelo.trim(),
            numero_serie: numeroSerie.trim()
        };

        const sucesso = equipamentoEdicao
            ? await EquipamentoRequests.editar(
                  equipamentoEdicao.id_equipamento,
                  equipamento
              )
            : await EquipamentoRequests.cadastrar(equipamento);

        if (sucesso) {
            alert(
                equipamentoEdicao
                    ? "Equipamento atualizado com sucesso!"
                    : "Equipamento cadastrado com sucesso!"
            );

            navigate("/equipamentos");
        } else {
            alert("Não foi possível salvar o equipamento.");
        }
    };

    return (
        <section className="form-equipamento-container">
            <form className="form-equipamento" onSubmit={salvar}>
                <h2>Dados do equipamento</h2>

                <div className="campos-equipamento">
                    <div className="campo-equipamento">
                        <label htmlFor="nome">Nome do equipamento *</label>
                        <input
                            id="nome"
                            type="text"
                            placeholder="Ex.: Celular"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="campo-equipamento">
                        <label htmlFor="marca">Marca *</label>
                        <input
                            id="marca"
                            type="text"
                            placeholder="Informe a marca"
                            value={marca}
                            onChange={(e) => setMarca(e.target.value)}
                        />
                    </div>

                    <div className="campo-equipamento">
                        <label htmlFor="modelo">Modelo *</label>
                        <input
                            id="modelo"
                            type="text"
                            placeholder="Informe o modelo"
                            value={modelo}
                            onChange={(e) => setModelo(e.target.value)}
                        />
                    </div>

                    <div className="campo-equipamento">
                        <label htmlFor="numeroSerie">Número de série *</label>
                        <input
                            id="numeroSerie"
                            type="text"
                            placeholder="Informe o número de série"
                            value={numeroSerie}
                            onChange={(e) => setNumeroSerie(e.target.value)}
                        />
                    </div>

                    <div className="campo-equipamento campo-cliente">
                        <label htmlFor="cliente">Cliente *</label>
                        <select
                            id="cliente"
                            value={idCliente}
                            onChange={(e) => setIdCliente(e.target.value)}
                        >
                            <option value="">Selecione um cliente</option>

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
                </div>

                <div className="botoes-form-equipamento">
                    <button
                        type="submit"
                        className="botao-salvar-equipamento"
                    >
                        {equipamentoEdicao
                            ? "Salvar alterações"
                            : "Cadastrar equipamento"}
                    </button>

                    <button
                        type="button"
                        className="botao-cancelar-equipamento"
                        onClick={() => navigate("/equipamentos")}
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </section>
    );
}

export default FormEquipamento;
