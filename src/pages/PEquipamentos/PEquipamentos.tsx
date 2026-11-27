import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navegacao from "../../components/Navegacao/Navegacao";
import ListagemEquipamentos from "../../components/Listagens/ListagemEquipamentos/ListagemEquipamentos";
import EquipamentoRequests from "../../fetch/EquipamentoRequests";
import "./PEquipamentos.css";

interface Equipamento {
    id_equipamento: number;
    id_cliente: number;
    nome: string;
    marca: string;
    modelo: string;
    numero_serie: string;
    nome_cliente: string;
}

function PEquipamentos() {
    const [equipamentos, setEquipamentos] = useState<Equipamento[]>([]);
    const navigate = useNavigate();

    const carregarEquipamentos = async () => {
        const dados = await EquipamentoRequests.listar();
        setEquipamentos(dados);
    };

    useEffect(() => {
        carregarEquipamentos();
    }, []);

    const editar = (equipamento: Equipamento) => {
        navigate(`/equipamentos/editar/${equipamento.id_equipamento}`, {
            state: { equipamento }
        });
    };

    const excluir = async (id: number) => {
        const confirmar = window.confirm("Deseja realmente excluir este equipamento?");

        if (!confirmar) {
            return;
        }

        const sucesso = await EquipamentoRequests.excluir(id);

        if (sucesso) {
            alert("Equipamento excluído com sucesso!");
            carregarEquipamentos();
        } else {
            alert("Não foi possível excluir o equipamento.");
        }
    };

    return (
        <main className="pagina-equipamentos">
            <Navegacao />

            <section className="equipamentos-conteudo">
                <div className="equipamentos-cabecalho">
                    <div>
                        <h1>Equipamentos</h1>
                        <p>Consulte os equipamentos cadastrados na assistência técnica.</p>
                    </div>

                    <button
                        className="botao-cadastrar-equipamento"
                        onClick={() => navigate("/equipamentos/cadastrar")}
                    >
                        + Cadastrar equipamento
                    </button>
                </div>

                <ListagemEquipamentos
                    equipamentos={equipamentos}
                    aoEditar={editar}
                    aoExcluir={excluir}
                />
            </section>
        </main>
    );
}

export default PEquipamentos;