
import { useNavigate } from "react-router-dom";
import "./PInicio.css";

function PInicio() {
    const navigate = useNavigate();

    return (
        <main className="inicio-container">
            <header className="inicio-header">
                <h2>Assistência Técnica</h2>
                <button onClick={() => navigate("/login")}>
                    Fazer login
                </button>
            </header>

            <section className="inicio-conteudo">
                <h1>Seja bem-vindo!</h1>
                <h2>Gerencie sua assistência técnica em um só lugar.</h2>
                <p>
                    Organize clientes, equipamentos e agendamentos
                    de maneira simples e prática.
                </p>
            </section>

            <footer className="inicio-footer">
                <p>Sistema de Gerenciamento de Assistência Técnica</p>
            </footer>
        </main>
    );
}

export default PInicio;