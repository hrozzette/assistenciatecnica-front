
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type ClienteDTO from "../../../dto/ClienteDTO";
import ClienteRequests from "../../../fetch/ClienteRequests";
import "./FormCliente.css";

interface Cliente {
    id_cliente: number;
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
}

interface Props {
    clienteEdicao: Cliente | null;
    aoSalvar: () => void;
    aoCancelar: () => void;
}

function FormCliente({ clienteEdicao, aoSalvar, aoCancelar }: Props) {
    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [telefone, setTelefone] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (clienteEdicao) {
            setNome(clienteEdicao.nome);
            setCpf(clienteEdicao.cpf);
            setTelefone(clienteEdicao.telefone || "");
            setEmail(clienteEdicao.email || "");
        } else {
            limparFormulario();
        }
    }, [clienteEdicao]);

    const limparFormulario = () => {
        setNome("");
        setCpf("");
        setTelefone("");
        setEmail("");
    };

    const salvar = async (e: FormEvent) => {
        e.preventDefault();

        if (!nome.trim() || !cpf.trim()) {
            alert("Nome e CPF são obrigatórios.");
            return;
        }

        const cliente: ClienteDTO = {
            nome: nome.trim(),
            cpf: cpf.trim(),
            telefone: telefone.trim(),
            email: email.trim()
        };

        let sucesso: boolean;

        if (clienteEdicao) {
            sucesso = await ClienteRequests.editar(
                clienteEdicao.id_cliente,
                cliente
            );
        } else {
            sucesso = await ClienteRequests.cadastrar(cliente);
        }

        if (sucesso) {
            alert(
                clienteEdicao
                    ? "Cliente atualizado com sucesso!"
                    : "Cliente cadastrado com sucesso!"
            );

            limparFormulario();
            aoSalvar();
        } else {
            alert("Não foi possível salvar o cliente.");
        }
    };

    return (
        <section className="form-cliente-container">
            <h2>{clienteEdicao ? "Editar cliente" : "Cadastrar cliente"}</h2>

            <form className="form-cliente" onSubmit={salvar}>
                <div className="campo-cliente">
                    <label htmlFor="nome">Nome *</label>
                    <input
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Nome completo"
                    />
                </div>

                <div className="campo-cliente">
                    <label htmlFor="cpf">CPF *</label>
                    <input
                        id="cpf"
                        type="text"
                        value={cpf}
                        onChange={(e) => setCpf(e.target.value)}
                        placeholder="Somente números"
                        maxLength={11}
                    />
                </div>

                <div className="campo-cliente">
                    <label htmlFor="telefone">Telefone</label>
                    <input
                        id="telefone"
                        type="text"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        placeholder="Telefone"
                    />
                </div>

                <div className="campo-cliente">
                    <label htmlFor="email-cliente">E-mail</label>
                    <input
                        id="email-cliente"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="E-mail"
                    />
                </div>

                <div className="botoes-cliente">
                    <button type="submit">
                        {clienteEdicao ? "Salvar alterações" : "Cadastrar"}
                    </button>

                    {clienteEdicao && (
                        <button
                            type="button"
                            className="botao-cancelar"
                            onClick={aoCancelar}
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

export default FormCliente;