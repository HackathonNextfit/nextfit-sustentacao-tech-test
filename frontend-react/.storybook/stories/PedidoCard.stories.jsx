
import PedidoCard from '../../src/components/PedidoCard'

export default { title: 'Pedidos/PedidoCard', component: PedidoCard }

const mock = { id: 12, cliente: 'Ana', total: 120.5 }

export const Default = { args: { pedido: mock, total: 120.5 } }
export const SemDados = { args: { pedido: null, total: 0 } }
