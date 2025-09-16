import React, { memo, useMemo } from 'react'
import { useCssHandles } from 'vtex.css-handles'
import { FormattedCurrency } from 'vtex.format-currency'
import { index as RichText } from 'vtex.rich-text'
import { useStateBuyTogether } from '../../hooks/useStateBuyTogether'
import { mapSKUItemsToCartItems } from '../../utils/mapSKUItemsToCartItems'

import { Item } from 'vtex.product-context/react/ProductTypes'
import { Block } from 'vtex.render-runtime'

const CSS_HANDLES_BUY_TOGETHER = [
  'buyTogether',
  'buyTogether__section',
  'buyTogether__icon',
  'buyTogether__article',
  'buyTogether__discount',
  'buyTogether__price',
  'buyTogether__buyTogether',
] as const

type BuyTogetherPriceProps = {
  textTotalPrice: string
  textDiscount: string
  benefit?: {
    campaign?: string
    product?: Product
    discount?: number
  }
  selectedItem?: Item
  product?: Product
}

const notNull = (item: CartItem | null): item is CartItem => item !== null

export const BuyTogetherPrice = memo(function BuyTogetherPrice({
  benefit,
  selectedItem,
  product,
  textTotalPrice,
  textDiscount,
}: BuyTogetherPriceProps) {
  const { handles } = useCssHandles(CSS_HANDLES_BUY_TOGETHER)
  const { priceCombo, discount, selectedTogether } = useStateBuyTogether()

  const cartItems = useMemo(() => {
    if (!benefit?.product?.items || !product || !selectedItem) {
      return null
    }

    return mapSKUItemsToCartItems([
      {
        quantity: 1,
        product: product,
        selectedItem:
          product.items.find((item) => item.itemId === selectedItem.itemId) ||
          product.items[0],
      },
      {
        quantity: 1,
        product: benefit.product,
        selectedItem: selectedTogether
          ? benefit.product.items.find(
              (item) => item.itemId === selectedTogether
            ) ?? benefit.product.items[0]
          : benefit.product.items[0],
      },
    ]).filter(notNull)
  }, [product, benefit, selectedTogether, selectedItem])

  return (
    <>
      <div className={handles.buyTogether__price}>
        <div className={handles.buyTogether__buyTogether}>
          <RichText text={textTotalPrice} />
          <FormattedCurrency value={priceCombo} />
        </div>
        <div className={handles.buyTogether__discount}>
          <RichText text={textDiscount} />
          <FormattedCurrency value={Math.round(discount)} />
        </div>
      </div>
      <Block id="add-to-cart-button" skuItems={cartItems} />
    </>
  )
})
