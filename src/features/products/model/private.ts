import { getProductsReqFx, searchProductReqFx } from "@/dal/products";
import { ProductTable } from "@/dal/types";
import { requiredStringValidator } from "@/shared/lib/validators";
import { attach, createEvent, createStore } from "effector";
import { createForm } from "effector-forms";
import { createGate } from "effector-react";
import { pending } from "patronum";


export const ProductListGate = createGate()

export const getProducts = createEvent()
export const searchProduct = createEvent<string>()

export const $products = createStore<ProductTable[]>([])
export const searchProductFx = attach({
  effect: searchProductReqFx
})
export const getProductsFx = attach({
  effect: getProductsReqFx
})


export const $isLoading = pending([searchProductFx, getProductsFx])

export const $isAddProductModalVisible = createStore(false)
export const openAddProductModal = createEvent()
export const closeAddProductModal = createEvent()

export const productSaved= createEvent<string>()


export const createProductForm = createForm({
  fields:{
    title:{
      init: '',
      rules: [requiredStringValidator]
    },
    brand:{
      init: '',
      rules: [requiredStringValidator]
    },
    sku:{
      init: '',
      rules: [requiredStringValidator]
    },
    rating:{
      init: '',
      rules: [requiredStringValidator]
    },
    price:{
      init: '',
      rules: [requiredStringValidator]
    },
    stock:{
      init: '',
      rules: [requiredStringValidator]
    },
  },
  validateOn: ['submit']
})