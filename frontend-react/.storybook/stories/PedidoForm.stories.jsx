
import PedidoForm from '../../src/components/PedidoForm'

export default { title: 'Pedidos/PedidoForm', component: PedidoForm }

export const Default = { args: { onAddItem: (it) => console.log('add', it) } }
