
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

export default function PedidoCard({ pedido, total }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6">Pedido</Typography>
        <Typography variant="body2">
          {pedido ? JSON.stringify(pedido, null, 2) : 'Sem dados do pedido'}
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 2 }}>Total: {total}</Typography>
      </CardContent>
    </Card>
  )
}
