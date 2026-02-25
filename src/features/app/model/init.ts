import { loadAccessTokenFx } from "@/dal/auth";
import { $isAppLoad, AppGate } from "./public";
import { sample } from "effector";




$isAppLoad
.on(loadAccessTokenFx.done,()=>true)



sample({
  clock: AppGate.open,
  target: loadAccessTokenFx
})