import React, { useEffect } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { FormattedCurrency } from 'vtex.format-currency'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'
import { index as RichText } from 'vtex.rich-text'
import { useStateBuyTogether } from '../../hooks/useStateBuyTogether'

import { useDispatchBuyTogether } from '../../hooks/useDispatchBuyTogether'
import './buyTogetherText.css'

const CSS_HANDLES_BUY_TOGETHER_TEXT = ['buyTogetherText'] as const

type BuyTogetherTextProps = {
  textViewProduct: string
  textViewCombo: string
  showPrice: boolean
}

export const BuyTogetherText: VTEXCustomComponent<BuyTogetherTextProps> = ({
  textViewCombo,
  textViewProduct,
  showPrice,
}: BuyTogetherTextProps) => {
  const { handles } = useCssHandles(CSS_HANDLES_BUY_TOGETHER_TEXT)
  const { product, selectedItem } = useProduct() as ProductContextState
  const { productView, priceCombo } = useStateBuyTogether()
  const dispatch = useDispatchBuyTogether()

  useEffect(() => {
    if (productView !== product?.productId && selectedItem) {
      dispatch({
        type: 'SET_BUY_TOGETHER',
        payload: selectedItem.itemId,
      })
    }
  }, [selectedItem?.itemId])

  if (productView === product?.productId) {
    return (
      <div data-product="view" className={handles.buyTogetherText}>
        <RichText text={textViewProduct} />
      </div>
    )
  }

  return (
    <div data-product="buy-together" className={handles.buyTogetherText}>
      <RichText text={textViewCombo} />{' '}
      {showPrice && <FormattedCurrency value={priceCombo} />}
    </div>
  )
}

BuyTogetherText.schema = {
  title: 'Buy Together Text',
  type: 'object',
  properties: {
    textViewProduct: {
      title: 'Text View Product',
      type: 'string',
      default: 'Producto actual',
    },
    textViewCombo: {
      title: 'Text Combo Price ',
      type: 'string',
      default: 'Precio en combo',
    },
    showPrice: {
      title: 'Show Price',
      type: 'boolean',
      default: true,
    },
  },
}

BuyTogetherText.defaultProps = {
  textViewProduct: 'Producto actual',
  textViewCombo: 'Precio en combo',
  showPrice: true,
}
