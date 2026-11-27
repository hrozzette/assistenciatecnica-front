
import { useLocation } from "react-router-dom";
import Navegacao from "../../components/Navegacao/Navegacao";
import FormEquipamento from "../../components/Formularios/FormEquipamento/FormEquipamento";
import "./PCadastroEquipamento.css";

interface Equipamento {
    id_equipamento: number;
    id_cliente: number;
    nome: string;
    marca: string;
    modelo: string;
    numero_serie: string;
    nome_cliente: string;
}

function PCadastroEquipamento() {
    const location = useLocation();
    const equipamentoEdicao: Equipamento | undefined = location.state?.equipamento;

    return (
        <main className="pagina-cadastro-equipamento">
            <Navegacao />

            <section className="cadastro-equipamento-conteudo">
                <div className="cadastro-equipamento-cabecalho">
                    <h1>
                        {equipamentoEdicao ? "Editar equipamento" : "Cadastrar equipamento"}
                    </h1>

                    <p>
                        {equipamentoEdicao
                            ? "Altere os dados do equipamento."
                            : "Preencha os dados para cadastrar um equipamento."}
                    </p>
                </div>

                <FormEquipamento equipamentoEdicao={equipamentoEdicao} />
            </section>
        </main>
    );
}

export default PCadastroEquipamento;