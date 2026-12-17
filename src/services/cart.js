import { CART } from './mock/cart'
import { mockResponse } from './mock/mockResponse'

export function getCart() {
  return mockResponse(CART)
}
