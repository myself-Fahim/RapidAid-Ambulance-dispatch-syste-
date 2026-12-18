"use client"
import { environmentManager, QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactNode } from "react"

const makeQueryClient = () => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 100
            }
        }
    })

}

let browserQueryClient: QueryClient | undefined = undefined

const getQueryClient = () => {
    if (environmentManager.isServer()) {
        return makeQueryClient()
    }

    else {
        if (!browserQueryClient) {
            browserQueryClient = makeQueryClient();
        }
        return browserQueryClient
    }

}


 export const QueryProvider = ({ children }: { children: ReactNode }) => {
    const queryClient = getQueryClient()
    return <QueryClientProvider client={queryClient}>
        {children}
    </QueryClientProvider>
}


