import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import style from "./Home.module.css";
import Produtos from "../produtos";

function Home() {
    return(
        <div className={style.home}>
            <Navbar />
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <div className={style.bannerHome}>
                <h2 className={style.tituloBannerHome}>ELF THC</h2>
                <p className={style.subtituloBannerHome}>Produtos Premium de Cannabis Legal - Experiência Superior em Cada Baforada</p>
                <div className={style.caixaBanner}>
                    <h1 className={style.tituloCaixaBanner}>🔒 A Vantagem Discreta</h1>
                    <p className={style.textoCaixaBanner}>Use em qualquer lugar, sem odor, sem problemas com a lei. ELF THC oferece produtos canabinoides de alta qualidade, certificados e em conformidade com a legislação. Variedade de blends, concentrações e sabores para todos os gostos.</p>
                </div>
                <div className={style.caixaButtonBanner}>
                    <button className={style.buttonBanner}>Primeira compra -20%</button>
                    <button className={style.buttonBanner}>Compre Agora</button>
                </div>
            </div>

            <Produtos />

            <Footer />
        </div>
    );
}

export default Home;