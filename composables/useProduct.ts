import { products } from '~/data/catalog'

export const useProduct = (slug: string) => products.find((product) => product.slug === slug) ?? products[0]
