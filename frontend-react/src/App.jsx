
import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import PedidoList from './components/PedidoList'
import PedidoCard from './components/PedidoCard'
import PedidoForm from './components/PedidoForm'

export default function App() {
  const [pedidoId, setPedidoId] = useState(1)
  const [pedido, setPedido] = useState(null)
  const [itens, setItens] = useState([{ nome: 'A', preco: 200, qtd: 1 }])
  const [total, setTotal] = useState(0)

  // BUG: dependências incorretas geram chamadas duplicadas (inclui 'pedido')
  useEffect(() => {
    fetch(`/api/pedidos/${pedidoId}`)
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(setPedido)
      .catch(() => setPedido(null))
  }, [pedido, pedidoId]) // deveria depender apenas de pedidoId

  // Integra com a API de cálculo
  function calcular() {
    // BUG: mutação direta do estado, itens não re-renderizam corretamente
    itens.push({ nome: 'B', preco: 50, qtd: 1 })
    fetch('/api/pedidos/calcular-total', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clienteId: 1,
        cupom: 'CUPOM10',
        itens: itens
      })
    }).then(r => r.json()).then(data => setTotal(data.total))
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h5">NextFit — Sustentação (Frontend)</Typography>

        <PedidoForm itens={itens} onAddItem={(item) => {
          // BUG: não usa setItens; altera array original (estado compartilhado inconsistente)
          itens.push(item)
        }}/>

        <Button variant="contained" onClick={calcular}>Calcular Total</Button>

        <PedidoCard pedido={pedido} total={total} />

        <PedidoList itens={itens} />

      </Stack>
    </Container>
  )
}
