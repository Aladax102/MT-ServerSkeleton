import { ConnectorRegistry } from "../../Core/ConnectorRegistry";
import { HTTPConnector } from "./HTTPConnector";

ConnectorRegistry.register(
    new HTTPConnector({
        id: "company-a-api",
        baseUrl: "https://api.company-a.com",
        tags: ["prod"],
        classes: ["finance"]
    })
)

ConnectorRegistry.register(
    new HTTPConnector({
        id: "company-b-api",
        baseUrl: "https://api.company-b.com",
        tags: ["staging"],
        classes: ["logistics"]
    })
)