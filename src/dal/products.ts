import { attachWrapper } from "@42px/effector-extra";
import { authRequestFx, Method, requestFx } from "./request";
import { Product } from "./types";





export const getProductsReqFx = attachWrapper({
  effect: requestFx, 
  mapParams: () => ({
    url: '/products',
    method: Method.get,
  }),
  mapResult: ({ result }) :{products: Product[]} => result.data,
  mapError: ({  error }) => error.response?.data,
})




export const searchProductReqFx = attachWrapper({
  effect: authRequestFx, 
  mapParams: (p: string) => ({
    url: '/products/search',
    method: Method.get,
    query:{q: p}
  }),
  mapResult: ({ result }) :{products: Product[]} => result.data,
  mapError: ({  error }) => error.response?.data,
})



