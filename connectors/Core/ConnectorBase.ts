export interface ConnectorContext
{
    action: string
    params?: Record <string, any>
}

export abstract class ConnectorBase {
    id: string
    tags: string[]
    classes: string[]

    constructor(options: {
        id: string
        tags?: string[]
        classes?:string[]
    }) {
        this.id = options.id
        this.tags = options.tags ?? []
        this.classes = options.classes ?? []
    }

    abstract call(ctx: ConnectorContext): Promise<any>
}