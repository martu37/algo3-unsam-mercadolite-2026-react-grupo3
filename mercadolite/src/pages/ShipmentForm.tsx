import type { Order } from "../domain/Order"
import { Button, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material"
import { ArrowBack } from "@mui/icons-material"
import { Link, useLocation, useNavigate } from 'react-router'
import { useState, type SubmitEvent } from 'react'
import { carriersMock } from "../mocks/carriersMock"
import { shipmentService } from "../services/shipmentService"

export function ShipmentForm() {
    const navigate = useNavigate()
    const state = useLocation().state as { order?: Order; carrierId?: number } | null

    const [trackingNumber, setTrackingNumber] = useState(state?.order?.trackingNumber ?? '')
    const [customer, setCustomer] = useState(state?.order?.customer ?? '')
    const [address, setAddress] = useState('')
    const [locality, setLocality] = useState(state?.order?.destination ?? '')
    const [product, setProduct] = useState(state?.order?.product ?? '')
    const [carrierId, setCarrierId] = useState(state?.carrierId ? String(state.carrierId) : '')
    const [estimatedDate, setEstimatedDate] = useState('')

    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleSubmit = async (e: SubmitEvent) => {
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
        if (Object.keys(newErrors).length > 0 || !state?.order) return

        await shipmentService.createFromOrder(state.order.id, {
            trackingNumber,
            customer,
            address,
            locality,
            product,
            carrierId: Number(carrierId),
            estimatedDate,
        })

        navigate('/envios')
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
                    {carriersMock.map((carrier)=>(
                        <MenuItem key={carrier.id} value={String(carrier.id)}>
                            {carrier.name}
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