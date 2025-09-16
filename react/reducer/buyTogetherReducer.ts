import {
  IStateContextBuyTogether,
  ReducerActions,
} from '../typings/buy-together'

const BuyTogetherReducer = (
  state: IStateContextBuyTogether,
  action: ReducerActions
): IStateContextBuyTogether => {
  switch (action.type) {
    case 'SET_CAMPAIGN':
      return {
        ...state,
        campaign: action.payload,
      }
    case 'SET_PRICE':
      return {
        ...state,
        price: action.payload,
      }
    case 'SET_DISCOUNT':
      return {
        ...state,
        discount: action.payload,
      }
    case 'SET_PRICE_COMBO':
      return {
        ...state,
        priceCombo: action.payload,
      }
    case 'SET_TOTAL_PRICE':
      return {
        ...state,
        totalPrice: action.payload,
      }
    case 'SET_BUY_TOGETHER':
      return {
        ...state,
        selectedTogether: action.payload,
      }
    case 'SET_ALL':
      return {
        ...action.payload,
      }

    default:
      return state
  }
}

export { BuyTogetherReducer }
