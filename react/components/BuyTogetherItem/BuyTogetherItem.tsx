import React, { useCallback, useEffect, useReducer } from 'react'

import { Item } from 'vtex.product-context/react/ProductTypes'
import { ProductListProvider } from 'vtex.product-list-context/ProductListContext'
import { Block } from 'vtex.render-runtime'
import { Icon } from 'vtex.store-icons'
import { INITIAL_STATE_BUY_TOGETHER } from '../../constants/buyTogether'
import {
  ContextBuyTogetherDispatch,
  ContextBuyTogetherState,
} from '../../context/buyTogetherContext'
import { BuyTogetherReducer } from '../../reducer/buyTogetherReducer'

import { useCssHandles } from 'vtex.css-handles'
import { BuyTogetherPrice } from '../BuyTogetherPrice/BuyTogetherPrice'
import { ProductTogether } from '../ProductTogether/ProductTogether'
import './buyTogetherItem.css'

type BuyTogetherItemProps = {
  benefit?: {
    campaign?: string
    product?: Product
    discount?: number
  }
  selectedItem?: Item
  product?: Product
  textTotalPrice: string
  textDiscount: string
}

const CSS_HANDLES_BUY_TOGETHER = [
  'buyTogether',
  'buyTogether__section',
  'buyTogether__icon',
  'buyTogether__article',
  'buyTogether__discount',
  'buyTogether__price',
  'buyTogether__buyTogether',
] as const

export const BuyTogetherItem: VTEXCustomComponent<BuyTogetherItemProps> = ({
  benefit,
  product,
  selectedItem,
  textDiscount,
  textTotalPrice,
}: BuyTogetherItemProps) => {
  const { handles } = useCssHandles(CSS_HANDLES_BUY_TOGETHER)
  const [state, dispatch] = useReducer(
    BuyTogetherReducer,
    INITIAL_STATE_BUY_TOGETHER
  )
  if (!benefit || !product || !selectedItem) {
    return null
  }

  const benefitPrice = useCallback(() => {
    if (
      !benefit?.product?.items[0]?.sellers[0]?.commertialOffer?.Price ||
      !benefit?.discount
    ) {
      return {
        price: 0,
        discount: 0,
        priceCombo: 0,
        totalPrice: 0,
      }
    }

    const price = benefit.product.items[0].sellers[0].commertialOffer.Price
    const discount =
      benefit.product.items[0].sellers[0].commertialOffer.Price *
      (benefit.discount / 100)

    return {
      price,
      discount,
      priceCombo: Math.round(price - discount),
      totalPrice: Math.round(
        price + product.items[0].sellers[0].commertialOffer.Price - discount
      ),
    }
  }, [benefit, product])

  useEffect(() => {
    if (!benefit?.campaign || !product?.productId) {
      return
    }
    dispatch({
      type: 'SET_ALL',
      payload: {
        campaign: benefit?.campaign,
        productView: product?.productId,
        selectedTogether: '',
        ...benefitPrice(),
      },
    })
  }, [benefit, benefitPrice, product, selectedItem])

  return (
    <ContextBuyTogetherState.Provider value={state}>
      <ContextBuyTogetherDispatch.Provider value={dispatch}>
        <ProductListProvider listName={'benefit'}>
          <article className={handles.buyTogether}>
            <div className={handles.buyTogether__section}>
              <div className={handles.buyTogether__article}>
                <Block position={0} product={product} id="product-summary" />
              </div>
              <div className={handles.buyTogether__article}>
                <Icon
                  activeClassName={handles.buyTogether__icon}
                  isActive
                  id="hpa-icon-plus-combo"
                  size={20}
                />
              </div>
              <div className={handles.buyTogether__article}>
                {benefit.product?.productId && (
                  <ProductTogether
                    idBenefit={benefit.product?.productId ?? ''}
                  />
                )}
              </div>
            </div>
            <div className={handles.buyTogether__section}>
              <BuyTogetherPrice
                benefit={benefit}
                product={product}
                selectedItem={selectedItem}
                textDiscount={textDiscount}
                textTotalPrice={textTotalPrice}
              />
            </div>
          </article>
        </ProductListProvider>
      </ContextBuyTogetherDispatch.Provider>
    </ContextBuyTogetherState.Provider>
  )
}

BuyTogetherItem.schema = {
  title: 'Buy Together Item',
  type: 'object',
  properties: {
    benefit: {
      title: 'Buy Together Benefit',
      type: 'object',
      properties: {
        textTotalPrice: {
          title: 'text Buy Together Total Price',
          type: 'string',
          default: '',
        },
        textDiscount: {
          title: 'text Buy Together Discount',
          type: 'string',
          default: '',
        },
      },
    },
  },
}

BuyTogetherItem.defaultProps = {
  textTotalPrice: 'Compra juntos',
  textDiscount: 'Ahorras',
}
