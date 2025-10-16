
import React, { useState } from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'

export default function PedidoForm({ itens, onAddItem }) {
  const [nome, setNome] = useState('Novo')
  const [preco, setPreco] = useState(99)
  const [qtd, setQtd] = useState(1)

  return (
    <Stack direction="row" spacing={2}>
      <TextField label="Item" value={nome} onChange={e => setNome(e.target.value)} size="small" />
      <TextField label="Preço" value={preco} onChange={e => setPreco(Number(e.target.value))} size="small" type="number" />
      <TextField label="Qtd" value={qtd} onChange={e => setQtd(Number(e.target.value))} size="small" type="number" />
      <Button variant="outlined" onClick={() => onAddItem({ nome, preco, qtd })}>Adicionar</Button>
    </Stack>
  )
}
