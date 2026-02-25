import Input from "antd/es/input/Input"
import styled from "styled-components"
import { getProducts, openAddProductModal, productSaved } from "../../model/private"
import { Button, notification } from "antd"
import { useUnit } from "effector-react"
import { $search } from "../../model/public"
import { useSearchParams } from "react-router-dom"

productSaved.watch((title) => notification.success({
  message: 'Продукт добавлен',
  description: `Продукт ${title} добавлен`,
  placement: 'topRight',
  duration: 3,
}))


export const ProductListHeader = () => {
  
  const searchText = useUnit($search)
  const [_, setParams] = useSearchParams()

  return (
    <Wrap>
      <Row>
        <Title>
          Товары
        </Title>
        <StyledInput value={searchText} onChange={(e) => setParams({ q: e.target.value })} />
      </Row>
      <Container>
        <Button onClick={() => {
          getProducts()
          setParams()
        }}>Обновить</Button>
        <Button onClick={() => openAddProductModal()}>Добавить</Button>
      </Container>
    </Wrap>
  )
}




const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  width: 70%;
`
const Row = styled.div`
  display: flex;
  gap: 20%;
  width: 100%;
  align-items: center;
`

const Container = styled.div`
  display: flex;
  width: 100%;
  justify-content: flex-end;
`

const StyledInput = styled(Input)`
  max-height: 40px;
`


const Title = styled.h1`
  font-size: 30px;
`