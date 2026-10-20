import type { Order } from "../domain/Order"
import type { Shipment, ShipmentStatus } from "../domain/Shipment"
import { Button, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material"
import { ArrowBack } from "@mui/icons-material"
import { Link, useLocation, useNavigate } from 'react-router'
import { useState, type SubmitEvent } from 'react'

type FormValues = {
    trackingNumber: string
    customer: string
    address: string
    locality: string
    product: string
    carrierId: string
    status: ShipmentStatus
    estimatedDate: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type LocationState = {
    order?: Order
    carrierId?: number
    shipment?: Shipment
} | null

const STATUSES: ShipmentStatus[] = [
    'Preparando',
    'Despachado',
    'En camino',
    'Demorado',
    'Entregado'
]

//PLACEHOLDER

const CARRIERS = [
  { id: 1, name: 'Andreani' },
  { id: 2, name: 'OCA' },
  { id: 3, name: 'Correo Argentino' },
  { id: 4, name: 'Urbano' },
]

export function ShipmentForm() {
    const state = useLocation().state as { order?: Order; carrierId?: number } | null

    const [trackingNumber, setTrackingNumber] = useState(state?.order?.trackingNumber ?? '')
    const [customer, setCustomer] = useState(state?.order?.customer ?? '')
    const [address, setAddress] = useState('')
    const [locality, setLocality] = useState(state?.order?.destination ?? '')
    const [product, setProduct] = useState(state?.order?.product ?? '')
    const [carrierId, setCarrierId] = useState(state?.carrierId ? String(state.carrierId) : '')
    const [status, setStatus] = useState<ShipmentStatus>('Preparando')
    const [estimatedDate, setEstimatedDate] = useState('')

    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault()

        const newErrors: Record <string, string> = {}
        if (!trackingNumber.trim()) newErrors.trackingNumber = 'Ingresá el número de seguimiento'
        if (!customer.trim()) newErrors.customer = 'Ingresá el cliente'
        if (!address.trim()) newErrors.address = 'Ingresá la dirección'
        if (!locality.trim()) newErrors.locality = 'Ingresá la localidad'
        if (!product.trim()) newErrors.product = 'Ingresá el producto'
        if (!carrierId) newErrors.carrierId = 'Elegí un transportista'
        if (!estimatedDate) newErrors.estimatedDate = 'Ingresá una fecha'
        else if (estimatedDate <= new Date().toLocaleDateString('en-CA')) {
            newErrors.estimatedDate = 'Elegí una fecha futura'
        }

        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        //TODO: Faltaría pegarle al backend para guardar y volver
    }

return (
    <>
        <Button component={Link} to="/pendientes" startIcon={<ArrowBack />}>
            Volver a pendientes
        </Button>
        <Typography variant="h5" component="h1" sx={{ my:2 }}>
            Nuevo envío
        </Typography>

        <Paper component="form" noValidate onSubmit={handleSubmit} sx={{ p:4, maxWidth: 700}}>
            <Stack spacing={3}>
                <TextField
                    label="N° de seguimiento"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    error={Boolean(errors.trackingNumber)}
                    helperText={errors.trackingNumber}
                />
                <TextField
                    label="Cliente"
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    error={Boolean(errors.customer)}
                    helperText={errors.customer}
                />
                <TextField
                    label="Dirección"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    error={Boolean(errors.address)}
                    helperText={errors.address}
                />
                <TextField
                    label="Localidad"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    error={Boolean(errors.locality)}
                    helperText={errors.locality}
                />
                <TextField
                    label="Producto"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    error={Boolean(errors.product)}
                    helperText={errors.product}
                />
                <TextField
                    select
                    label="Transportista"
                    value={carrierId}
                    onChange={(e) => setCarrierId(e.target.value)}
                    error={Boolean(errors.carrierId)}
                    helperText={errors.carrierId}
                >
                    {CARRIERS.map((carrier)=>(
                        <MenuItem key={carrier.id} value={String(carrier.id)}>
                            {carrier.name}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    select
                    label="Estado"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ShipmentStatus)}
                >
                    {STATUSES.map((status)=>(
                        <MenuItem key={status} value={status}>
                            {status}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    type="date"
                    label="Fecha estimada de entrega"
                    value={estimatedDate}
                    onChange={(e) => setEstimatedDate(e.target.value)}
                    error={Boolean(errors.estimatedDate)}
                    helperText={errors.estimatedDate}
                    slotProps={{ inputLabel: { shrink: true } }}
                />

                <Stack direction="row" spacing={2} sx={{justifyContent: 'flex-end'}}>
                    <Button component={Link} to="/pendientes" variant="outlined">
                        Cancelar
                    </Button>
                    <Button type="submit" variant="contained">
                        Guardar
                    </Button>
                </Stack>
            </Stack>
        </Paper>
    </>
)
}