export interface CallListContext {
    action: string
    tags?: string[]
    classes?: string[]
    params?: Record<string, any>
    parallel?: boolean
    timeout?: number
}

export interface CallResult {
    connectorId: string
    success: boolean
    data?: any
    error?: string
    durationMs: number
}