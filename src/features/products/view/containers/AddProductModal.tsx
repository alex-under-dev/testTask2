import { useForm } from "effector-forms"
import styled from "styled-components"
import { $isAddProductModalVisible, closeAddProductModal, createProductForm } from "../../model/private"
import { Button, Input, Modal } from "antd"
import { useUnit } from "effector-react"
import { TableColumns } from "../const"





export const AddProductModal = () => {

    const { fields, submit } = useForm(createProductForm)

    const isVisible = useUnit($isAddProductModalVisible)

    return (
        <Modal
            open={isVisible}
            onCancel={() => closeAddProductModal()}
            footer={false}
        >
            <Wrap onSubmit={(e) => {
                submit()
                e.preventDefault()
            }}>
                {TableColumns.title}
                <Input
                    value={fields.title.value}
                    onChange={(e) => fields.title.onChange(e.target.value)}
                    status={fields.title.hasError() ? 'error' : ''}
                />
                {TableColumns.brand}
                <Input
                    value={fields.brand.value}
                    onChange={(e) => fields.brand.onChange(e.target.value)}
                    status={fields.brand.hasError() ? 'error' : ''}
                />
                {TableColumns.sku}
                <Input
                    value={fields.sku.value}
                    onChange={(e) => fields.sku.onChange(e.target.value)}
                    status={fields.sku.hasError() ? 'error' : ''}
                />
                {TableColumns.rating}
                <Input
                    value={fields.rating.value}
                    onChange={(e) => fields.rating.onChange(e.target.value)}
                    status={fields.rating.hasError() ? 'error' : ''}
                />
                {TableColumns.price}
                <Input
                    value={fields.price.value}
                    onChange={(e) => fields.price.onChange(e.target.value)}
                    status={fields.price.hasError() ? 'error' : ''}
                />
                {TableColumns.stock}
                <Input
                    value={fields.stock.value}
                    onChange={(e) => fields.stock.onChange(e.target.value)}
                    status={fields.stock.hasError() ? 'error' : ''}
                />
                <Button htmlType="submit">Добавить</Button>
            </Wrap>
        </Modal>
    )
}




const Wrap = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding: 20px;
`