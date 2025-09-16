import { mapCatalogProductToProductSummary } from 'vtex.product-summary/ProductSummaryCustom'
import { Benefit } from '../typings/buy-together'

export const mapBenefitsProductsItems = (benefits: Benefit[]) => {
  return benefits.reduce((acc, benefit) => {
    const items = benefit.items
      .map((item) => ({
        campaign: benefit.name,
        product: mapCatalogProductToProductSummary(item.benefitProduct),
        discount: item.discount,
      }))
      .filter((item) => item.discount > 0)

    return [...acc, ...items]
  }, [] as any)
}
