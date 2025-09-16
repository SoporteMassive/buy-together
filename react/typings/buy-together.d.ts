import { Item } from 'vtex.product-context/react/ProductTypes'
export interface ProductsBenefits {
  product: Product
}

export interface Product {
  cacheId: string
  benefits: Benefit[]
  __typename: string
}

export interface Benefit {
  featured: boolean
  id: string
  name: string
  items: BenefitItem[]
  teaserType: string
  __typename: string
}

export interface BenefitItem {
  benefitProduct: BenefitProduct
  discount: number
  minQuantity: number
  benefitSKUIds: string[]
  __typename: string
}

export interface BenefitProduct {
  cacheId: string
  productName: string
  productId: string
  description: string
  linkText: string
  categoryId: string
  brand: string
  properties: Property[]
  specificationGroups: Specification[]
  items: BenefitProductItem[]
  __typename: string
}

export interface BenefitProductItem {
  itemId: string
  name: string
  nameComplete: string
  complementName: string
  ean: string
  referenceId: ReferenceID[]
  measurementUnit: string
  unitMultiplier: number
  images: Image[]
  sellers: Seller[]
  variations: Variation[]
  __typename: string
}

export interface Image {
  imageId: string
  imageLabel: string
  imageTag: string
  imageUrl: string
  imageText: string
  __typename: string
}

export interface ReferenceID {
  Key: string
  Value: string
  __typename: string
}

export interface Seller {
  sellerId: string
  sellerName: SellerName
  addToCartLink: string
  sellerDefault: boolean
  commertialOffer: CommertialOffer
  __typename: string
}

export interface CommertialOffer {
  Price: number
  ListPrice: number
  PriceWithoutDiscount: number
  RewardValue: number
  PriceValidUntil: string
  AvailableQuantity: number
  Tax: number
  CacheVersionUsedToCallCheckout: string
  Installments: Installment[]
  __typename: string
}

export interface Installment {
  Value: number
  InterestRate: number | null
  TotalValuePlusInterestRate: number
  NumberOfInstallments: number
  Name: string
  PaymentSystemName: string
  __typename: string
}

export type SellerName = string

export interface Variation {
  name: string
  __typename: string
}

export interface Property {
  name: string
  values: string[]
  __typename: string
}

export interface Specification {
  name: string
  originalName: string
  specifications?: Specification[]
  __typename: string
  values?: string[]
}

export interface IStateContextBuyTogether {
  campaign: string
  price: number
  discount: number
  priceCombo: number
  totalPrice: number
  productView: string
  selectedTogether: string
}

export interface BuyTogetherItem {
  product: MaybeProduct
  selectedItem: Item
}

export type ReducerActions =
  | {
      type: 'SET_CAMPAIGN'
      payload: string
    }
  | {
      type: 'SET_PRICE'
      payload: number
    }
  | {
      type: 'SET_DISCOUNT'
      payload: number
    }
  | {
      type: 'SET_PRICE_COMBO'
      payload: number
    }
  | {
      type: 'SET_TOTAL_PRICE'
      payload: number
    }
  | {
      type: 'SET_ALL'
      payload: IStateContextBuyTogether
    }
  | {
      type: 'SET_BUY_TOGETHER'
      payload: string
    }

export type Dispatch = (action: ReducerActions) => void
