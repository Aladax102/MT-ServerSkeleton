import { ConnectorBase } from "./ConnectorBase";

export class ConnectorRegistry {
    private static connectors: Map<string, ConnectorBase> = new Map()

    static register(connector: ConnectorBase) {
        if (this.connectors.has(connector.id)) {
            throw new Error(`Connector ${connector.id} already registered`)
        }
    }
    
    static unregister(id: string) {
        this.connectors.delete(id)
    }

    static getAll(): ConnectorBase[] {
        return Array.from(this.connectors.values())
    }

    static getById(id: string): ConnectorBase | undefined {
        return this.connectors.get (id)
    }
}