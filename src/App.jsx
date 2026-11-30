
import { useState } from 'react'
import './App.css'
import logoSorvete from './assets/logoSorvete.png'
import milkshake from './assets/milkshake.png'
import casquinhas from './assets/casquinha.png'
import copo from './assets/copo.png'
import acai from './assets/acai.Png'
import pistache from './assets/pistache.png'
import promocao from './assets/promocao.png'

function App() {
  const [pedidos, setPedidos] = useState([])
  const [emPreparo, setEmPreparo] = useState(null)
  const [chamadas, setChamadas] = useState([])
  const [ultimoPedido, setUltimoPedido] = useState(null)
  const [produto, setProduto] = useState('Casquinha')
  const [quantidade, setQuantidade] = useState(1)
  const [pedidoTemporario, setPedidoTemporario] = useState([])

  const produtos = [
    { nome: 'Casquinha', tempo: 3 },
    { nome: 'Copo de sorvete', tempo: 5 },
    { nome: 'Açaí', tempo: 7 },
    { nome: 'Milk-shake', tempo: 8 },
    { nome: 'Sundae', tempo: 6 },
    { nome: 'Pedido especial', tempo: 12 }
  ]

  function adicionarPedido() {
    const item = produtos.find(p => p.nome === produto)
    const novoNumero =
      Math.max(0, ...pedidos.map(p => p.numero),
        emPreparo?.numero || 0,
        ...chamadas.map(p => p.numero),
        ultimoPedido?.numero || 0
      ) + 1

    const novoPedido = {
      numero: novoNumero,
      produto,
      quantidade: Number(quantidade),
      tempo: item.tempo,
      status: 'Aguardando'
    }

    setPedidos([...pedidos, novoPedido])
    setQuantidade(1)
  }

  function chamarProximo() {
    if (emPreparo) {
      alert('Finalize o pedido atual antes de chamar outro!')
      return
    }

    if (pedidos.length === 0) {
      alert('Não existem pedidos na fila!')
      return
    }

    const proximo = pedidos[0]
    setEmPreparo(proximo)
    setPedidos(pedidos.slice(1))
  }

  function finalizarPedido() {
    if (!emPreparo) return

    setChamadas(prev => [emPreparo, ...prev].slice(0, 5))
    setUltimoPedido(emPreparo)
    setEmPreparo(null)
  }

  const tempoFila = pedidos.reduce(
    (total, pedido) => total + pedido.tempo, 0
  )

  return (
    <div className="app">
      <header className="topo">
        <div className="marca">
          <img src={logoSorvete} alt="Logo Gelato Mary" />
          <div className="titulo">
            <h1 className="tituloGelato">Gelato Mary</h1>
            <p>O sabor da felicidade!</p>
          </div>
        </div>
      </header>

      <main>
        <section className="painel-chamada">
          <h2> Último pedido chamado:</h2>
          <strong>
            {ultimoPedido
              ? `Pedido ${String(ultimoPedido.numero).padStart(3, '0')}`
              : 'Nenhum pedido chamado'}
          </strong>
          <p>Retire seu pedido no balcão!</p>
        </section>

        <section className="controles">
          <div className="card-controle">
            <h2>➕ Adicionar pedido</h2>

            <label>Produto</label>
            <select
              value={produto}
              onChange={e => setProduto(e.target.value)}
            >
              {produtos.map(p => (
                <option key={p.nome} value={p.nome}>
                  {p.nome} - {p.tempo} min
                </option>
              ))}
            </select>

            <label>Quantidade</label>
            <input
              type="number"
              min="1"
              value={quantidade}
              onChange={e =>
                setQuantidade(Math.max(1, Number(e.target.value)))
              }
            />

            <button className="btn-adicionar" onClick={adicionarPedido}>
              Adicionar à fila
            </button>
          </div>

          <div className="card-controle">
            <h2>📢 Controle de atendimento</h2>

            <button className="btn-chamar" onClick={chamarProximo}>
              Chamar próximo
            </button>

            <button
              className="btn-finalizar"
              onClick={finalizarPedido}
              disabled={!emPreparo}
            >
              Finalizar pedido
            </button>
          </div>
        </section>

        <section className="estatisticas">
          <div>
            <span>Pedidos na fila</span>
            <strong>{pedidos.length}</strong>
          </div>
          <div>
            <span>Tempo estimado da fila</span>
            <strong>{tempoFila} min</strong>
          </div>
        </section>

        <section className="secao-preparo">
          <h2> Em preparo</h2>

          {emPreparo ? (
            <div className="pedido-preparo">
              <strong>
                Pedido #{String(emPreparo.numero).padStart(3, '0')}
              </strong>
              <p>{emPreparo.produto} - Quantidade: {emPreparo.quantidade}</p>
              <span>⏱ Estimativa: {emPreparo.tempo} minutos</span>
              <span className="status-preparo">EM PREPARO</span>
            </div>
          ) : (
            <p className="vazio">Nenhum pedido em preparo no momento.</p>
          )}
        </section>

        <section className="secao-fila">
          <h2> Fila de pedidos</h2>

          {pedidos.length === 0 ? (
            <p className="vazio">Não há pedidos aguardando.</p>
          ) : (
            pedidos.map((pedido, index) => {
              const tempoEstimado =
                (emPreparo?.tempo || 0) +
                pedidos
                  .slice(0, index + 1)
                  .reduce((total, p) => total + p.tempo, 0)

              return (
                <div className="pedido-fila" key={pedido.numero}>
                  <div>
                    <strong>
                      Pedido #{String(pedido.numero).padStart(3, '0')}
                    </strong>
                    <p>{pedido.produto} × {pedido.quantidade}</p>
                  </div>
                  <div className="informacao-fila">
                    <span>AGUARDANDO</span>
                    <strong>{tempoEstimado} min</strong>
                  </div>
                </div>
              )
            })
          )}
        </section>

        <section className="secao-chamadas">
          <h2> Chamadas anteriores</h2>

          {chamadas.length === 0 ? (
            <p className="vazio">Nenhuma chamada anterior.</p>
          ) : (
            <div className="lista-chamadas">
              {chamadas.map(pedido => (
                <div key={pedido.numero}>
                  <strong>
                    #{String(pedido.numero).padStart(3, '0')}
                  </strong>
                  <span>Chamado</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="sabores">
  
  <section className="cardapio">
    <h2> Cardápio</h2>
      <p>Os mais pedidos!</p>
  </section>
  <h2>Nosso Cardápio</h2>

   <div className="lista-sabores">

    <div className="card-sabor">
      <img src={casquinhas} alt="Casquinhas" className="imagem-produto"  />
      <span>Casquinhas</span>
    </div>

    <div className="card-sabor">
      <img src={copo} alt="Copos de sorvete" className="imagem-produto" />
      <span>Copos de sorvete</span>
    </div>

    <div className="card-sabor">
      <img src={milkshake} alt="Milkshakes" className="imagem-produto" />
      <span>Milkshakes</span>
    </div>

    <div className="card-sabor">
      <img src={pistache} alt="Sorvete de pistache" className="imagem-produto" />
      <span>Pistache</span>
    </div>
    <div className="card-sabor">
      <img src={acai} alt="Açaí" className="imagem-produto" />
      <span>Açaí</span>
    </div>

  </div>
</section>

        <section className="promocao">
          <h2> Promoção do dia!</h2>
          <p>Consulte nosso sabor especial: Doce Harmonia!</p>
        </section>
        <div className="card-sabor">
      <img src={promocao} alt="Sabor especial" className="imagem-promoção" />
      <p class="promocao-p">Doce Harmonia por apenas R$ 29,99</p>
    </div>
      </main>

      <footer>
        Obrigado pela preferência! 
      </footer>
    </div>
  )
}

export default App
