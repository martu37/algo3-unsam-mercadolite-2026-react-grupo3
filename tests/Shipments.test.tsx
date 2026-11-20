import { render, screen, within } from '@testing-library/react'
  import userEvent from '@testing-library/user-event'
  import { MemoryRouter } from 'react-router'
  import { Shipment } from '../src/domain/Shipment'
  import { carriersMock } from '../src/mocks/carriersMock'
  import { Shipments } from '../src/pages/Shipments'
  import { carrierService } from '../src/services/carrierService'
  import { shipmentService } from '../src/services/shipmentService'
  import { Status } from '../src/domain/Status'
  import { statusService } from '../src/services/statusService'
  import { createShipmentsFixture } from './fixtures/shipments'

  const renderShipments = () =>
    render(
      <MemoryRouter>
        <Shipments />
      </MemoryRouter>,
    )

  const rowOf = async (trackingNumber: string) =>
    (await screen.findByText(trackingNumber)).closest('tr')!

  let shipments: Shipment[]

  beforeEach(() => {
    shipments = createShipmentsFixture()
    vi.spyOn(carrierService, 'getAll').mockResolvedValue(carriersMock)
    vi.spyOn(shipmentService, 'getPage').mockResolvedValue({
      content: shipments.slice(0, 10),
      page: 1,
      size: 10,
      totalElements: 14,
      totalPages: 2,
    })
    vi.spyOn(statusService, 'getAll').mockResolvedValue([
      Status.fromJson({ value: 'IN_TRANSIT', description: 'En camino' }),
      Status.fromJson({ value: 'DELAYED', description: 'Demorado' }),
      Status.fromJson({ value: 'DELIVERED', description: 'Entregado' }),
    ])
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  test('shows 10 shipments per page with the carrier name', async () => {
    renderShipments()
    const row = await rowOf('AR-100234')

    expect(within(row).getByText('Andreani')).toBeTruthy()
    expect(screen.getAllByRole('row')).toHaveLength(11)
  })

  test('goes to the next page', async () => {
    renderShipments()
    await rowOf('AR-100234')

    vi.mocked(shipmentService.getPage).mockResolvedValueOnce({
      content: shipments.slice(10),
      page: 2,
      size: 10,
      totalElements: 14,
      totalPages: 2,
    })

    await userEvent.click(screen.getByRole('button', { name: 'Go to page 2' }))

    expect(await screen.findByText('AR-100247')).toBeTruthy()
    expect(screen.queryByText('AR-100234')).toBeNull()
    expect(shipmentService.getPage).toHaveBeenLastCalledWith({
      page: 2,
      search: '',
      status: undefined,
    })
  })

  test('filters by status', async () => {
    renderShipments()
    await rowOf('AR-100234')

    vi.mocked(shipmentService.getPage).mockResolvedValueOnce({
      content: [Object.assign(new Shipment(), shipments[6], { status: 'Demorado' })],
      page: 1,
      size: 10,
      totalElements: 1,
      totalPages: 1,
    })

    await userEvent.click(screen.getByRole('combobox', { name: 'Estado' }))
    await userEvent.click(screen.getByRole('option', { name: 'Demorado' }))

    expect(await screen.findByText('AR-100240')).toBeTruthy()
    expect(screen.queryByText('AR-100234')).toBeNull()
    expect(shipmentService.getPage).toHaveBeenLastCalledWith({
      page: 1,
      search: '',
      status: 'Demorado',
    })
  })

  test('delivering a shipment updates its status and hides the button', async () => {
    vi.spyOn(shipmentService, 'deliver').mockResolvedValue(
      Object.assign(new Shipment(), shipments[1], {
        status: 'Entregado',
        deliveredDate: '2026-11-09',
      }),
    )
    renderShipments()
    const row = await rowOf('AR-100235')

    await userEvent.click(within(row).getByRole('button', { name: 'Entregar' }))

    expect(await within(row).findByText('Entregado')).toBeTruthy()
    expect(within(row).queryByRole('button', { name: 'Entregar' })).toBeNull()
    expect(shipmentService.deliver).toHaveBeenCalledWith(shipments[1].id)
  })

  test('shows an error when the delivery fails', async () => {
    vi.spyOn(shipmentService, 'deliver').mockRejectedValue(
      new Error('No se pudo entregar el envío AR-100239'),
    )
    renderShipments()
    const row = await rowOf('AR-100239')

    await userEvent.click(within(row).getByRole('button', { name: 'Entregar' }))

    expect(
      await screen.findByText('No se pudo entregar el envío AR-100239'),
    ).toBeTruthy()
  })

  test('shows the shipments empty message across its seven columns', async () => {
    vi.mocked(shipmentService.getPage).mockResolvedValue({
      content: [],
      page: 1,
      size: 10,
      totalElements: 0,
      totalPages: 1,
    })
    renderShipments()

    expect(
      (await screen.findByRole('cell', { name: 'No hay envíos' })).getAttribute(
        'colspan',
      ),
    ).toBe('7')
    expect(
      screen.getAllByRole('columnheader').map((cell) => cell.textContent),
    ).toEqual([
      'N° de seguimiento',
      'Cliente',
      'Destino',
      'Estado',
      'Transportista',
      'Fecha estimada',
      'Acciones',
    ])
  })