import {
  Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow,
} from "@mui/material";
import OrderRow from "./OrderRow";

export default function OrderTable({
  pedidos = [],
  transportistas = [],
  onConfirmar = () => {},
}) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>N° de seguimiento</TableCell>
            <TableCell>Cliente</TableCell>
            <TableCell>Destino</TableCell>
            <TableCell>Producto</TableCell>
            <TableCell>Transportista</TableCell>
            <TableCell>Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {pedidos.map((pedido) => (
            <OrderRow
              key={pedido.id}
              pedido={pedido}
              transportistas={transportistas}
              onConfirmar={onConfirmar}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}