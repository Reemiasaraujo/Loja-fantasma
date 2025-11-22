import style from "./Navbar.module.css";
import Logo from "../../assest/Logo.ico";
import Lupa from "../../assest/Loupa.png";
import usuario from "../../assest/usuario.png";
import carrinho from "../../assest/carrinho.png";

function Navbar() {
    return (
        <nav>
            <div className={style.alerta}>
                <p>⚠️ Aviso Legal: Consulte as leis locais antes de comprar. Uso exclusivo para maiores de 21 anos. </p>
            </div>
            <div className={style.navbar}>
                <div className={style.logomarca}>
                    <img src={Logo} alt="Logo da Loja Fantasma" className={style.logo}/>
                    <h1 className={style.titulonahome}>ELF THC</h1>
                </div>
                <div className={style.linksdirecionaisnoHome}>
                    <a href="/mais-vendidos" className={style.linksdirecionais}>Mais Vendidos</a>
                    <a href="/produtos" className={style.linksdirecionais}>Todos os Produtos</a>
                    <a href="/atacado" className={style.linksdirecionais}>Atacado</a>
                    <a href="/qualidade" className={style.linksdirecionais}>Qualidade</a>
                </div>
                <div className={style.Navbar}>
                    <button className={style.linksdirecionais} aria-label="Pesquisar">
                        <img src={Lupa} alt="Icone de Lupa" className={style.iconLupa}/>
                    </button>
                    <button className={style.linksdirecionais} aria-label="Minha conta">
                        <img src={usuario} alt="Icone de Usuario" className={style.iconUsuario}/>
                    </button>
                    <button className={style.linksdirecionais} aria-label="Carrinho de compras">
                        <img src={carrinho} alt="Icone de Carrinho" className={style.iconCarrinho}/>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;