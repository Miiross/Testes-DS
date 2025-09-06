import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Produto } from "../../../components/Produto";


describe("Teste do componente Produto", () =>{
    it("deve renderizar o nome do produto corretamente", () => {
        render (<Produto nome="Chuteira" preco="800"/>)

        const elementoProduto = screen.getByText("Chuteira");

        expect(elementoProduto).toBeInTheDocument();
  
    })

    it("Deve renderizar o preço do produto corretamente", () => {
        render(<Produto nome= "Bota" preco="400"/>)

        const preco = screen.getByText("R$ 400,00");

        expect(preco).toBeInTheDocument();
    })

})

