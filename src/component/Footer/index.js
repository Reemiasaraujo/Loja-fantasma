import React from 'react';
import style from "./Footer.module.css";

function Footer() {
    return(
        <footer>
            <div className={style.Footercontent}>
                <div>
                    <h3>Hookah THC</h3>
                    <p>Experiência premium de canabinoides. Discreto, potente e legal.</p>
                    
                </div>
                <div>

                </div>
                <div>

                </div>
                <div>

                </div>
            </div>
            <p>© 2024 Hookah THC. Todos os direitos reservados.</p>
            <p className={style.Footercontent}>Produtos exclusivos para maiores de 21 anos. Consulte a legislação local antes de comprar.</p>
        </footer>
    );
}

export default Footer;