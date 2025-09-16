import React from 'react'
import { useQuery } from 'react-apollo'
import { mapCatalogProductToProductSummary } from 'vtex.product-summary/ProductSummaryCustom'
import { Block } from 'vtex.render-runtime'
import { QueryProduct } from 'vtex.store-resources'

type ProductTogetherProps = {
  idBenefit: string
}

export const ProductTogether = ({ idBenefit }: ProductTogetherProps) => {
  const { data, loading } = useQuery(QueryProduct, {
    variables: {
      identifier: {
        field: 'id',
        value: idBenefit,
      },
    },
    skip: !idBenefit,
  })

  if (!data?.product || loading) {
    return null
  }

  return (
    <Block
      position={0}
      product={mapCatalogProductToProductSummary(data?.product)}
      id="product-summary"
    />
  )
}
