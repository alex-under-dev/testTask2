import { useGate, useUnit } from "effector-react"
import { $isLoading, $products, ProductListGate } from "../../model/private"
import { Table } from "antd"
import styled from "styled-components"
import { ProductTable } from "@/dal/types"
import { createColumns } from "../../lib"
import { AddProductModal, ProductListHeader } from "../containers"
import { STOK_LEVELS, StokLevels, TableColumns } from "../const"



const columns = createColumns<ProductTable>([
  {
    key: 'title',
    title: TableColumns.title,
    width: '20%',
    sorter: (a, b) => {
      const valA = a.title ?? ''
      const valB = b.title ?? ''
      return valA.localeCompare(valB)
    }
  },
  {
    key: 'brand',
    title: TableColumns.brand,
    width: '20%',
    sorter: (a, b) => {
      const valA = a.brand ?? ''
      const valB = b.brand ?? ''
      return valA.localeCompare(valB)
    }
  },
  {
    key: 'sku',
    title: TableColumns.sku,
    width: '15%',
    sorter: (a, b) => {
      const valA = a.title ?? ''
      const valB = b.title ?? ''
      return valA.localeCompare(valB)
    }
  },
  {
    key: 'rating',
    title: TableColumns.rating,
    width: '15%',
    sorter: (a, b) => a.rating - b.rating,
    render: (value: number) => (
      <>
        <Rating $isLow={value < 3}>
          {value}
        </Rating>
        <span>/5</span>
      </>
    ),
  },
  {
    key: 'price',
    title: TableColumns.price,
    width: '10%',
    sorter: (a, b) => a.price - b.price,
  },
  {
    key: 'stock',
    title: TableColumns.stock,
    width: '10%',
    render: (val: number) => {
      if (val <= STOK_LEVELS.low) {
        return <>{StokLevels.low}</>
      }
      if (val <= STOK_LEVELS.medium) {
        return <>{StokLevels.medium}</>
      }
      return <>{StokLevels.hight}</>
    },
    sorter: (a, b) => a.stock - b.stock,
  }
])

export const ProductList = () => {

  useGate(ProductListGate)
  const isLoading = useUnit($isLoading)
  const products = useUnit($products)
  if (!products) {
    return null
  }
  return (
    <Wrap>
      <TableWrapper>
        <AddProductModal />
        <Table
          loading={isLoading}
          title={() => <ProductListHeader />}
          columns={columns}
          dataSource={products}
          rowKey={'id'}
          pagination={{
            pageSize: 20,
            showTotal: (total, range) =>
              <span className="total-text">
                Показано <span className="number">{range[0]}–{range[1]}</span> из <span className="number">{total}</span>
              </span>
          }}
        />
      </TableWrapper>
    </Wrap>
  )
}

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`


const TableWrapper = styled.div`
  .ant-pagination-total-text {
    margin-right: auto;
    opacity: 0.5;
    .number{
      font-weight: 700;
    }
  }
`

const Rating = styled.span<{ $isLow: boolean }>`
  font-weight: 600;
  color: ${({ $isLow }) => ($isLow ? '#ff4d4f' : 'inherit')};
`
