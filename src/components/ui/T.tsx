import { nbsp } from '../../utils/nbsp'

export function T({ children }: { children: string }) {
  return <>{nbsp(children)}</>
}
