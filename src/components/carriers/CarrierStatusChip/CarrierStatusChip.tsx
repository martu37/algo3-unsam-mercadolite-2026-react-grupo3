import type { Carrier } from '../../../domain/Carrier'
import { StatusChip } from '../../ui/StatusChip/StatusChip'

type CarrierStatusChipProps = {
  carrier: Carrier
}

export function CarrierStatusChip({ carrier }: CarrierStatusChipProps) {
  return (
    <StatusChip
      label={carrier.statusDescription}
      tone={carrier.isActive() ? 'success' : 'neutral'}
    />
  )
}