import { useContext } from 'react'

import { ContextBuyTogetherDispatch } from '../context/buyTogetherContext'

const useDispatchBuyTogether = () => {
  const context = useContext(ContextBuyTogetherDispatch)

  if (context === undefined || context === null) {
    throw new Error(
      `useDispatchBuyTogether must be used within a BuyTogetherContext`
    )
  }

  return context
}

export { useDispatchBuyTogether }
