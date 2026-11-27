
import { Link, useNavigate } from "react-router-dom";
import "./Navegacao.css";

function Navegacao() {
    const navigate = useNavigate();

    const sair = () => {
        localStorage.removeItem("usuarioLogado");
        navigate("/");
    };

    return (
        <header className="navegacao">
            <h2>Assistência Técnica</h2>

            <nav>
                <Link to="/inicio">Início</Link>
                <Link to="/clientes">Clientes</Link>
                <Link to="/equipamentos">Equipamentos</Link>
                <Link to="/agendamentos">Agendamentos</Link>
                <button onClick={sair}>Sair</button>
            </nav>
        </header>
    );
}

export default Navegacao;