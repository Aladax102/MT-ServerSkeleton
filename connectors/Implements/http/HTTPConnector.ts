import { ConnectorBase, ConnectorContext } from "../../Core/ConnectorBase";

export class HTTPConnector extends ConnectorBase {
    private baseUrl: string
    private headers?: Record<string, string>

    constructor(options: {
        id: string
        baseUrl: string
        tags?: string[]
        classes?: string[]
        headers?: Record<string, string>
    }) {
        super(options)
        this.baseUrl = options.baseUrl
        this.headers = options.headers
    }

    async call(ctx: ConnectorContext): Promise<any> {
        const url = `${this.baseUrl}/$(ctx.action)`

        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...this.headers
            },
            body: JSON.stringify(ctx.params ?? {})
        })

        if (!res.ok) {
            throw new Error(`HTTP $(res.status) - $res.statusText`)
        }

        return res.json()
    }
}