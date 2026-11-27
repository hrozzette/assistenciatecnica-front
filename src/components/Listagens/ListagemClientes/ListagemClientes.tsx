
import "./ListagemClientes.css";

interface Cliente {
    id_cliente: number;
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
}

interface Props {
    clientes: Cliente[];
    aoEditar: (cliente: Cliente) => void;
    aoExcluir: (id: number) => void;
}

function ListagemClientes({ clientes, aoEditar, aoExcluir }: Props) {
    return (
        <section className="listagem-clientes">
            <h2>Clientes cadastrados</h2>

            <div className="tabela-container">
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>CPF</th>
                            <th>Telefone</th>
                            <th>E-mail</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {clientes.length > 0 ? (
                            clientes.map((cliente) => (
                                <tr key={cliente.id_cliente}>
                                    <td>{cliente.nome}</td>
                                    <td>{cliente.cpf}</td>
                                    <td>{cliente.telefone}</td>
                                    <td>{cliente.email}</td>
                                    <td>
                                        <div className="acoes-cliente">
                                            <button
                                                onClick={() => aoEditar(cliente)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="botao-excluir"
                                                onClick={() => aoExcluir(cliente.id_cliente)}
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5}>
                                    Nenhum cliente encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default ListagemClientes;