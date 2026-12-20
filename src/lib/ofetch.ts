import { ofetch } from "ofetch";

const backendURL = process.env.NEXT_PUBLIC_API_URL
export const apiFetch = ofetch.create({
    baseURL:backendURL
})