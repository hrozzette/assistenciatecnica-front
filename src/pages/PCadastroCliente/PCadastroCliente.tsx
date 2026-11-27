
import { useLocation, useNavigate } from "react-router-dom";
import Navegacao from "../../components/Navegacao/Navegacao";
import FormCliente from "../../components/Formularios/FormCliente/FormCliente";
import "./PCadastroCliente.css";

interface Cliente {
    id_cliente: number;
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
}

function PCadastroCliente() {
    const navigate = useNavigate();
    const location = useLocation();

    const clienteEdicao: Cliente | null =
        location.state?.cliente || null;

    const salvar = () => {
        navigate("/clientes");
    };

    const cancelar = () => {
        navigate("/clientes");
    };

    return (
        <main className="pagina-cadastro-cliente">
            <Navegacao />

            <section className="cadastro-cliente-conteudo">
                <div className="cadastro-cliente-cabecalho">
                    <h1>
                        {clienteEdicao ? "Editar cliente" : "Cadastrar cliente"}
                    </h1>

                    <p>
                        {clienteEdicao
                            ? "Atualize os dados do cliente."
                            : "Preencha os dados para cadastrar um novo cliente."}
                    </p>
                </div>

                <FormCliente
                    clienteEdicao={clienteEdicao}
                    aoSalvar={salvar}
                    aoCancelar={cancelar}
                />
            </section>
        </main>
    );
}

export default PCadastroCliente;