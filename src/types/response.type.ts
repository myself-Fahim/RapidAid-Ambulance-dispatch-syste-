export type TResponseError = {
    data: {
        success: boolean,
        statusCode: number,
        name: string,
        message: string,
        error?: {
            statusCode: number,
            name: string
        },
        stack?: string

    }

}
export type TResponse = {
    data: {

        success: boolean,
        statusCode: number,
        name: string,
        message: string,
        stack?: string
    }
}