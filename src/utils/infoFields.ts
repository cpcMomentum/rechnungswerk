import type { InfoField } from '@/types/api'

/** New list of hidden info-block fields after switching one field on or off. */
export function withInfoField(hidden: readonly InfoField[], field: InfoField, shown: boolean): InfoField[] {
	const rest = hidden.filter(f => f !== field)
	return shown ? rest : [...rest, field]
}
