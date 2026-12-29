import { Actor } from './actor.js'
import { tr } from './language.js'

export { FOODS } from './snacks.js'
export const NAMES = tr(
  { watermelon: 'melancia', apple: 'maçã', cheesebread: 'pão de queijo', juice: 'suco', cake: 'bolo', banana: 'banana' },
  { watermelon: 'watermelon', apple: 'apple', cheesebread: 'cheese bread', juice: 'juice', cake: 'cake', banana: 'banana' },
)
export const food = (kind) => new Actor(`food-${kind}`, 'track', { scale: 260 })
