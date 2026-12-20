import { apiFetch } from "@/lib/ofetch"
import { TLogin } from "@/types/authPayload.type"

export const loginApi = (payload : TLogin) =>{
    
   return apiFetch("/api/v1/auth/login",{
        method:"POST",
        body:JSON.stringify(payload)
    })


}