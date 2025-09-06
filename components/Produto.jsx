import { Button } from "./button";

export const Produto = ({nome, preco}) =>
{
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

            <Button></Button>
        </div>
    )
}
