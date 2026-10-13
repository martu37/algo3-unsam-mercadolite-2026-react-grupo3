import { useState } from "react";
import { TableRow, TableCell, Select, MenuItem, Button } from "@mui/material";

export default function OrderRow({ pedido, transportistas, onConfirmar }) {
  const [transportistaId, setTransportistaId] = useState("");

  return (
    <TableRow hover>
      <TableCell>{pedido.nroSeguimiento}</TableCell>
      <TableCell>{pedido.cliente}</TableCell>
      <TableCell>{pedido.destino}</TableCell>
      <TableCell>{pedido.producto}</TableCell>
      <TableCell>
        <Select
          size="small"
          displayEmpty
          value={transportistaId}
          onChange={(e) => setTransportistaId(e.target.value)}
        >
          <MenuItem value="">Sin asignar</MenuItem>
          {transportistas.map((t) => (
            <MenuItem key={t.id} value={t.id}>
              {t.nombre}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell>
        <Button
          variant="contained"
          disabled={!transportistaId}
          onClick={() => onConfirmar(pedido, transportistaId)}
        >
          Confirmar
        </Button>
      </TableCell>
    </TableRow>
  );
}