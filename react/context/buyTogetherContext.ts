import { createContext } from 'react'

import { Dispatch, IStateContextBuyTogether } from '../typings/buy-together'

const ContextBuyTogetherState = createContext<IStateContextBuyTogether | null>(
  null
)

const ContextBuyTogetherDispatch = createContext<Dispatch | null>(null)

export { ContextBuyTogetherDispatch, ContextBuyTogetherState }
