import {useEffect, useState} from 'react'

import { Produto } from '../components/Produto'

function App() {
  const [numero, setNumero] = useState(0)
  const [numeroEmReais, setNumeroEmReais] = useState("");

    const converterNumerosEmReais = (valorNumero) => {
        setNumeroEmReais("R$ " + valorNumero)
    }

    useEffect(() => {
        converterNumerosEmReais(numero)
    }, [numero]);

  return (
    <div>
      <Produto nome="Mesa" preco="500"  />
      <Produto nome="Cadeira" preco="100"  />
      <Produto nome="Caneco" preco="40"  />
      <Produto nome="Luva" preco="20"  />
      <Produto nome="Sal" preco="5200"  />
      <Produto nome="Bola" preco="1100"  />



        <input
            type="number"
            name="valor"
            value={numero}
            onChange={(evento) => setNumero(evento.target.value)}
        />

        <div>
            Valor recebido: {numero}
        </div>
        <div>
            Valor em reais: {numeroEmReais}
        </div>
    </div>
  )
}

export default App
