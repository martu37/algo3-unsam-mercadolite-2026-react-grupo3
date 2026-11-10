import Button from '@mui/material/Button'
import TableCell from '@mui/material/TableCell'
import TableRow from '@mui/material/TableRow'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  DataTable,
  type DataTableColumn,
} from '../src/components/ui/DataTable/DataTable'
import { carriersMock } from '../src/mocks/carriersMock'

test('renders column headers and composes rows with the complete domain object', async () => {
  const carrier = carriersMock[0]
  const onSelect = vi.fn()
  const columns: DataTableColumn[] = [
    { id: 'name', header: 'Transportista' },
    { id: 'actions', header: 'Acciones', align: 'right' },
  ]

  render(
    <DataTable
      items={[carrier]}
      columns={columns}
      emptyMessage="Sin resultados"
      renderRow={(item) => (
        <TableRow>
          <TableCell>{item.name}</TableCell>
          <TableCell align="right">
            <Button onClick={() => onSelect(item)}>
              {item.isActive() ? 'Seleccionar' : 'Inactivo'}
            </Button>
          </TableCell>
        </TableRow>
      )}
    />,
  )

  expect(
    screen.getAllByRole('columnheader').map((cell) => cell.textContent),
  ).toEqual(['Transportista', 'Acciones'])
  const row = screen.getByText(carrier.name).closest('tr')!
  expect(within(row).getAllByRole('cell')).toHaveLength(2)
  await userEvent.click(within(row).getByRole('button', { name: 'Seleccionar' }))
  expect(onSelect.mock.calls[0][0]).toBe(carrier)
})

test('derives the empty message colspan from the columns without rendering rows', () => {
  const renderRow = vi.fn(() => <TableRow />)
  const columns = [
    { id: 'name', header: 'Nombre' },
    { id: 'actions', header: 'Acciones' },
  ]
  const { rerender } = render(
    <DataTable
      items={[]}
      columns={columns}
      renderRow={renderRow}
      emptyMessage="Sin resultados"
    />,
  )

  expect(
    screen.getByRole('cell', { name: 'Sin resultados' }).getAttribute('colspan'),
  ).toBe('2')
  expect(renderRow).not.toHaveBeenCalled()

  rerender(
    <DataTable
      items={[]}
      columns={columns.slice(0, 1)}
      renderRow={renderRow}
      emptyMessage="Sin resultados"
    />,
  )
  expect(
    screen.getByRole('cell', { name: 'Sin resultados' }).getAttribute('colspan'),
  ).toBe('1')
})

test('renders the footer outside the table within the same container', () => {
  render(
    <DataTable
      items={[]}
      columns={[{ id: 'name', header: 'Nombre' }]}
      renderRow={() => <TableRow />}
      emptyMessage="Sin resultados"
      footer={<Button>Siguiente página</Button>}
    />,
  )

  const next = screen.getByRole('button', { name: 'Siguiente página' })
  expect(next.closest('table')).toBeNull()
  expect(next.parentElement?.contains(screen.getByRole('table'))).toBe(true)
})
