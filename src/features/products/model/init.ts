import { sample } from "effector";
import { v4 as uuid } from 'uuid';
import {
  $isAddProductModalVisible,
  $products,
  closeAddProductModal,
  createProductForm,
  productSaved,
  getProducts,
  getProductsFx,
  openAddProductModal,
  ProductListGate,
  searchProduct,
  searchProductFx
} from "./private";
import { debounce } from 'patronum/debounce'
import { DEBOUNCE_TIMEOUT } from "./const";
import { $search, setSearch } from "./public";


$products
  .on([getProductsFx.doneData, searchProductFx.doneData], (_, p) => p.products)
  .on(createProductForm.formValidated, (state, p) => {[
      {
        ...p,
        rating: Number(p.rating),
        price: Number(p.price),
        stock: Number(p.stock),
        id: uuid(),
      },
      ...state
    ]
  })
  .reset(ProductListGate.close)
 

$isAddProductModalVisible
  .on(openAddProductModal, () => true)
  .reset([closeAddProductModal, ProductListGate.close, createProductForm.formValidated])

$search
  .reset(getProductsFx.done)

sample({
  clock: setSearch,
  target: searchProduct
})

sample({
  clock: ProductListGate.open,
  target: getProductsFx
})

sample({
  clock: debounce({ source: searchProduct, timeout: DEBOUNCE_TIMEOUT }),
  target: searchProductFx
})

sample({
  clock: getProducts,
  target: getProductsFx
})

sample({
  clock: createProductForm.formValidated,
  fn: ({ title }) => title,
  target: [createProductForm.reset, productSaved]
})