
import FormLogin from "../../components/Formularios/FormLogin/FormLogin";
import "./PLogin.css";

function PLogin() {
    return (
        <main className="pagina-login">

            <section className="login-lateral">

                <div className="login-marca">
                    <h1>ASSISTÊNCIA</h1>
                    <h1 className="texto-destaque">TÉCNICA</h1>

                    <p className="login-slogan">
                        SEU MUNDO MAIS CONECTADO COM A TECNOLOGIA
                    </p>
                </div>

                <div className="login-engrenagem">
                    ⚙
                </div>

                <p className="login-descricao">
                    Soluções inteligentes em manutenção,
                    tecnologia e suporte técnico.
                    Cuidamos dos seus equipamentos
                    para você ficar tranquilo!
                </p>

                <p className="login-direitos">
                    © 2026 Assistência Técnica
                </p>

            </section>

            <section className="login-area">

                <div className="login-conteudo">
                    <h2>Bem-vindo!</h2>

                    <p className="login-subtitulo">
                        Entre com seus dados para acessar o sistema.
                    </p>

                    <FormLogin />
                </div>

            </section>

        </main>
    );
}

export default PLogin;
