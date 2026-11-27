
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navegacao from "../../components/Navegacao/Navegacao";
import ListagemClientes from "../../components/Listagens/ListagemClientes/ListagemClientes";
import ClienteRequests from "../../fetch/ClienteRequests";
import "./PClientes.css";

interface Cliente {
    id_cliente: number;
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
}

function PClientes() {
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const navigate = useNavigate();

    const carregarClientes = async () => {
        const dados = await ClienteRequests.listar();

        if (dados) {
            setClientes(dados);
        }
    };

    useEffect(() => {
        carregarClientes();
    }, []);

    const excluirCliente = async (id: number) => {
        const confirmar = window.confirm(
            "Deseja realmente excluir este cliente?"
        );

        if (!confirmar) {
            return;
        }

        const sucesso = await ClienteRequests.excluir(id);

        if (sucesso) {
            alert("Cliente excluído com sucesso!");
            carregarClientes();
        } else {
            alert("Não foi possível excluir o cliente.");
        }
    };

    const editarCliente = (cliente: Cliente) => {
        navigate(`/clientes/editar/${cliente.id_cliente}`, {
            state: { cliente }
        });
    };

    return (
        <main className="pagina-clientes">
            <Navegacao />

            <section className="clientes-conteudo">
                <div className="clientes-cabecalho">
                    <div>
                        <h1>Clientes</h1>
                        <p>Consulte e gerencie os clientes cadastrados.</p>
                    </div>

                    <button
                        className="botao-cadastrar-cliente"
                        onClick={() => navigate("/clientes/cadastrar")}
                    >
                        + Cadastrar cliente
                    </button>
                </div>

                <ListagemClientes
                    clientes={clientes}
                    aoEditar={editarCliente}
                    aoExcluir={excluirCliente}
                />
            </section>
        </main>
    );
}

export default PClientes;