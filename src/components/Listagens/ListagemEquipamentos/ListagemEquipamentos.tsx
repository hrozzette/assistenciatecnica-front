
import "./ListagemEquipamentos.css";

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
    equipamentos: Equipamento[];
    aoEditar: (equipamento: Equipamento) => void;
    aoExcluir: (id: number) => void;
}

function ListagemEquipamentos({ equipamentos, aoEditar, aoExcluir }: Props) {
    return (
        <section className="listagem-equipamentos">
            <h2>Equipamentos cadastrados</h2>

            <div className="tabela-equipamentos-container">
                <table>
                    <thead>
                        <tr>
                            <th>Equipamento</th>
                            <th>Marca</th>
                            <th>Modelo</th>
                            <th>Número de série</th>
                            <th>Cliente</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {equipamentos.length > 0 ? (
                            equipamentos.map((equipamento) => (
                                <tr key={equipamento.id_equipamento}>
                                    <td>{equipamento.nome}</td>
                                    <td>{equipamento.marca}</td>
                                    <td>{equipamento.modelo}</td>
                                    <td>{equipamento.numero_serie}</td>
                                    <td>{equipamento.nome_cliente}</td>
                                    <td>
                                        <div className="acoes-equipamento">
                                            <button
                                                onClick={() => aoEditar(equipamento)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="botao-excluir"
                                                onClick={() => aoExcluir(equipamento.id_equipamento)}
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6}>
                                    Nenhum equipamento encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default ListagemEquipamentos;