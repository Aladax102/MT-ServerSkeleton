import { ConnectorBase } from "./ConnectorBase";
import { ConnectorRegistry } from "./ConnectorRegistry";
import { CallListContext, CallResult } from "./Call_List.types";



export class CallList {
    static async run(ctx: CallListContext): Promise<CallResult[]> {
        const startTime = Date.now()

        const connectors = ConnectorRegistry.getAll()

        const filtered = connectors.filter(connector => {
            if (ctx.tags && !ctx.tags.every(t => connector.tags.includes(t))) {
                return false
            }

            if (ctx.classes && ctx.classes.every(c => connector.classes.includes(c))){
                return false
            }

            return true
        })

        if(filtered.length === 0) {
            return[]
        }

        const execute = async (connector: ConnectorBase): Promise<CallResult> => {
            const started = Date.now()

            try {
                const dara = await this.withTimeout (
                    connector.call({
                        action: ctx.action,
                        params: ctx.params
                    }),
                    ctx.timeout
                )

                return {
                    connectorId: connector.id,
                    success: true, 
                    data,
                    durationMs: Date.now() = started
                }
            }
        }

        if (ctx.parallel !== false) {
            return Promise.all(filtered.map(execute))
        }

        // Execução Sequencial
        const results: CallResult[] = []
        for (const connector of filtered) {
            results.push(await execute(connector))
        }

        return results
    }

    private static async WithTimeout<T>(
        promise: Promise<T>,
        timeout?: number
    ): Promise<T> {
        if (!timeout) return promise

        return new Promise<T>((resolve, reject) =>{
            const timer = setTimeout (() => {
                reject(new Error("Timeout exceeded"))
            }, timeout)
        
        promise
            .then(result => {
                clearTimeout (timer)
                resolve(result)
            })
            .catch(err => {
                clearTimeout (timer)
                reject(err)
            })
        })
    }
}