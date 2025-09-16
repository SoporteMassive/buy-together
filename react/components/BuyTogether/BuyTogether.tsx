import React, { useCallback, useEffect, useState } from 'react'
import { useQuery } from 'react-apollo'
import { useProduct } from 'vtex.product-context'
import { ProductContextState } from 'vtex.product-context/react/ProductTypes'
import { mapCatalogProductToProductSummary } from 'vtex.product-summary/ProductSummaryCustom'
import { Block } from 'vtex.render-runtime'
import { index as RichText } from 'vtex.rich-text'
import { SliderLayout } from 'vtex.slider-layout'
import { QueryProductBenefits } from 'vtex.store-resources'
import { Benefit, ProductsBenefits } from '../../typings/buy-together'
import { mapBenefitsProductsItems } from '../../utils/mapBenefitsProductsItems'

import { useCssHandles } from 'vtex.css-handles'
import './buyTogether.css'

const CSS_HANDLES_BUY_TOGETHER = [
  'buyTogetherWrapper',
  'buyTogetherWrapper__header',
  'buyTogetherWrapper__content',
] as const

type BuyTogetherProps = {
  title: string
}

export const BuyTogether: VTEXCustomComponent<BuyTogetherProps> = ({
  title,
}: BuyTogetherProps) => {
  const { handles } = useCssHandles(CSS_HANDLES_BUY_TOGETHER)
  const { selectedItem, product } = useProduct() as ProductContextState
  const [benefits, setBenefits] = useState<Benefit[]>([])

  const { data: benefitsProducts } = useQuery<ProductsBenefits>(
    QueryProductBenefits,
    {
      variables: {
        identifier: {
          field: 'sku',
          value: selectedItem?.itemId,
        },
      },
      skip: !selectedItem,
    }
  )

  const getAllBenefits = useCallback(() => {
    const benefitsByProduct = benefitsProducts?.product?.benefits

    if (benefitsByProduct?.length) {
      setBenefits(mapBenefitsProductsItems(benefitsByProduct))
    }
  }, [benefitsProducts])

  useEffect(() => {
    getAllBenefits()
  }, [getAllBenefits])

  if (!benefits?.length) {
    return null
  }

  return (
    <section className={handles.buyTogetherWrapper}>
      <div className={handles.buyTogetherWrapper__header}>
        <RichText text={title} />
      </div>
      <div className={handles.buyTogetherWrapper__content}>
        <SliderLayout
          itemsPerPage={{
            desktop: 1,
            tablet: 1,
            phone: 1,
          }}
          centerMode={{
            desktop: 'disabled',
            tablet: 'disabled',
            phone: 'disabled',
          }}
          showNavigationArrows={'always'}
          showPaginationDots={'never'}
        >
          {benefits.map((benefit, index) => (
            <Block
              id="buy-together-item"
              key={`${index}`}
              benefit={benefit}
              selectedItem={selectedItem}
              product={mapCatalogProductToProductSummary(product)}
            />
          ))}
        </SliderLayout>
      </div>
    </section>
  )
}

BuyTogether.schema = {
  title: 'Buy Together',
  type: 'object',
  properties: {
    title: {
      title: 'Buy Together Title',
      type: 'string',
      default: null,
    },
  },
}

BuyTogether.defaultProps = {
  title: '### ¡Ahorra con este combo!',
}
