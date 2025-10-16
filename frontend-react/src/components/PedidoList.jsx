
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'

export default function PedidoList({ itens }) {
  if (!itens?.length) return <Typography variant="body2">Sem itens</Typography>
  return (
    <List>
      {itens.map((it, idx) => (
        // BUG: falta de key exclusiva nos itens
        <ListItem>
          <ListItemText primary={`${it.nome} x${it.qtd}`} secondary={`R$ ${it.preco}`} />
        </ListItem>
      ))}
    </List>
  )
}
