import { useContext } from 'react'

import { ContextBuyTogetherState } from '../context/buyTogetherContext'

const useStateBuyTogether = () => {
  const context = useContext(ContextBuyTogetherState)

  if (context === undefined || context === null) {
    throw new Error(
      `useStateBuyTogether must be used within a BuyTogetherContext`
    )
  }

  return context
}

export { useStateBuyTogether }
