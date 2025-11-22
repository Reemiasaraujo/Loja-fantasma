import React, { useState, useEffect } from 'react';
import style from './Produtos.module.css';

function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        console.log("Produtos component mounted"); // ← Adicione este log
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        try {
            console.log("Fetching products..."); // ← Adicione este log
            const response = await fetch('http://localhost:5000/api/produtos');
            console.log("Response status:", response.status); // ← Adicione este log
            const data = await response.json();
            console.log("Products loaded:", data); // ← Adicione este log
            setProdutos(data);
            setCarregando(false);
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
            setCarregando(false);
        }
    };

    const adicionarAoCarrinho = (produto) => {
        const carrinhoAtual = JSON.parse(localStorage.getItem('carrinho')) || [];
        const produtoExistente = carrinhoAtual.find(item => item.id === produto.id);
        
        if (produtoExistente) {
            produtoExistente.quantidade += 1;
        } else {
            carrinhoAtual.push({
                ...produto,
                quantidade: 1
            });
        }
        
        
        localStorage.setItem('carrinho', JSON.stringify(carrinhoAtual));
        
        
        alert(`✅ ${produto.nome} adicionado ao carrinho!`);
        
        console.log('Carrinho atual:', carrinhoAtual);
    };

    if (carregando) {
        return <div className={style.carregando}>Carregando produtos...</div>;
    }

    return (
        <div className={style.produtosContainer}>
            <h2 className={style.tituloSecao}>Nossos Produtos</h2>
            <div className={style.listaProdutos}>
                {produtos.map(produto => (
                    <div key={produto.id} className={style.cardProduto}>
                        <div className={style.imagemContainer}>
                            <img 
                                src={produto.imagem} 
                                alt={produto.nome}
                                className={style.imagemProduto}
                            />
                            {produto.em_desconto && (
                                <span className={style.tagDesconto}>-{Math.round((1 - produto.preco/produto.preco_original) * 100)}%</span>
                            )}
                        </div>
                        
                        <div className={style.infoProduto}>
                            <h3 className={style.nomeProduto}>{produto.nome}</h3>
                            <p className={style.descricaoProduto}>{produto.descricao}</p>
                            
                            <div className={style.precoContainer}>
                                {produto.em_desconto ? (
                                    <>
                                        <span className={style.precoOriginal}>
                                            R$ {produto.preco_original.toFixed(2)}
                                        </span>
                                        <span className={style.precoDesconto}>
                                            R$ {produto.preco.toFixed(2)}
                                        </span>
                                    </>
                                ) : (
                                    <span className={style.precoNormal}>
                                        R$ {produto.preco.toFixed(2)}
                                    </span>
                                )}
                            </div>
                            
                            <button 
                                className={style.botaoComprar}
                                onClick={() => adicionarAoCarrinho(produto)}
                            >
                                🛒 Comprar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Produtos;