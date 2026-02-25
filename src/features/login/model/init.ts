import { sample } from "effector";
import { $errorResponseText, loginForm, loginFx } from "./private";
import { pushNavigate } from "@/features/app/model";
import { RouterPath } from "@/router/types";


$errorResponseText
.on(loginFx.failData,((_,{message})=>message))
.reset(loginFx.done)


sample({
clock: loginForm.formValidated,
target: loginFx
})


sample({
  clock: loginFx.done,
  fn:()=>RouterPath.productList,
  target: [pushNavigate, loginForm.reset],
})
