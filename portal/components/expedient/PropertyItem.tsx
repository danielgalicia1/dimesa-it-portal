import type { InfoItemProps } from "@/components/ui/InfoItem"
import { InfoItem } from "@/components/ui/InfoItem"

export type PropertyItemProps = InfoItemProps

export function PropertyItem(props: PropertyItemProps) {
  return <InfoItem {...props} />
}
