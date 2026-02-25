import { $isNeedSaveAccessTokenInLocalStorage, setIsNeedSaveAccessTokenInLocalStorage } from "@/dal/auth/units"
import { $errorResponseText, loginForm, loginFx } from "../../model/private"
import { Button, Checkbox, Spin } from "antd"
import Input from "antd/es/input/Input"
import { useForm } from "effector-forms"
import { useUnit } from "effector-react"
import styled, { css } from "styled-components"

export const Login = () => {
  const { fields, submit } = useForm(loginForm)
  const errorResponseText = useUnit($errorResponseText)
  const isLoading = useUnit(loginFx.pending)
  const isNeedSaveAccessTokenInLocalStorage = useUnit($isNeedSaveAccessTokenInLocalStorage)

  return (
    <Wrap onSubmit={(e) => {
      e.preventDefault()
      submit()
    }}>
      <Container>
        <Input
          placeholder="login"
          value={fields.username.value}
          onChange={(e) => fields.username.onChange(e.target.value)}
          status={fields.username.hasError() ? 'error' : ''}
        />
        {fields.username.hasError() && <ErrorText>{fields.username.errorText()}</ErrorText>}
      </Container>
      <Container>
        <Input
          type={'password'}
          placeholder="password"
          value={fields.password.value}
          onChange={(e) => fields.password.onChange(e.target.value)}
          status={fields.password.hasError() ? 'error' : ''}
        />
        {fields.password.hasError() && <ErrorText>{fields.password.errorText()}</ErrorText>}
      </Container>
      {isLoading
        ? <Spin size='large' />
        : <ContentRow>
          <Button htmlType="submit" >вход</Button>
          <CheckboxContainer>
            <Checkbox checked={isNeedSaveAccessTokenInLocalStorage} onClick={() => setIsNeedSaveAccessTokenInLocalStorage(!isNeedSaveAccessTokenInLocalStorage)} /> Запомнить меня
          </CheckboxContainer>
        </ContentRow>
      }
      {errorResponseText && <ErrorText>
        {errorResponseText}
      </ErrorText>}
    </Wrap>
  )

}


const Wrap = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100vw;
  align-items: center;
`
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  position: relative;
  justify-content: flex-end;
`

const ContentRow = styled.div`
  display: flex;
  gap: 25px;
`

const ErrorText = styled.div`
  font-size: 15px;
  color: red;
`

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`