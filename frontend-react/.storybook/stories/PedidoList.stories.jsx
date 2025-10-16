
import PedidoList from '../../src/components/PedidoList'

export default { title: 'Pedidos/PedidoList', component: PedidoList }

export const ComItens = { args: { itens: [{ nome:'A', preco: 100, qtd: 1 }, { nome:'B', preco: 50, qtd: 2 }] } }
export const Vazio = { args: { itens: [] } }
