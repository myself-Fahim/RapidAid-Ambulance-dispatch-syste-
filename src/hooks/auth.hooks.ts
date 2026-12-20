import { loginApi } from "@/api/auth.api"
import { TLogin } from "@/types/authPayload.type"
import { TResponse, TResponseError } from "@/types/response.type"
import { useMutation } from "@tanstack/react-query"

export const useLogin = () =>{

    return useMutation<TResponse,TResponseError,TLogin>({
        mutationFn:loginApi
    })
}