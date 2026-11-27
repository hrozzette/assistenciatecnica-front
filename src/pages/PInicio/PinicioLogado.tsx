import Navegacao from "../../components/Navegacao/Navegacao";
function PInicioLogado() {
    const usuarioLogado = localStorage.getItem("usuarioLogado");

    const dadosUsuario = usuarioLogado
        ? JSON.parse(usuarioLogado)
        : null;

    return (
        <main>
            <Navegacao />

            <section className="inicio-conteudo">
                <h1>Bem-vindo, {dadosUsuario?.usuario?.nome}!</h1>
                <h2>Gerencie sua assistência técnica.</h2>
                <p>
                    Utilize o menu para acessar os módulos do sistema.
                </p>
            </section>
        </main>
    );
}

export default PInicioLogado;