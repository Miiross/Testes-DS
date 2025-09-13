import { Button } from "./button";
import { Counter } from "./counter";
import { useState } from "react";

export const Produto = ({nome, preco}) =>
{
    const [productCount, setProductCount] = useState(0);

    const converterValorEmReais = (valor) => {
        return new Intl.NumberFormat("pt-Br",{
            style: "currency",
            currency: "BRL",
        }).format(valor);
    }




    return (
        <div>
            <h4> {nome}</h4>
            <p> {converterValorEmReais(preco)}</p>

            <Counter
                onDecrement={() => 
                    setProductCount((prev) => (prev > 0 ? prev - 1 : 0)
                )}
                onIncrement={() => setProductCount((prev) => 
                    prev + 1
                )}
            />

            <Button onClick={() => {
                alert(nome + " - " + converterValorEmReais(preco));
            }}>
                adicionar ao Carrinho({productCount} produtos)
            </Button>
        </div>
    )
}
