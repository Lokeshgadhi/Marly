// Snowflake schema definitions for MARLY's mock connected data source
// These represent the tables in the Snowflake Production warehouse

export interface TableConfig {
    tableName: string
    columns: { name: string, type: string }[]
    description?: string
}

export const MOCK_SCHEMA_DEFINITIONS: TableConfig[] = [
    {
        tableName: "CUSTOMERS",
        description: "Core customer profiles including identity and plan tiers",
        columns: [
            { name: "id", type: "integer" },
            { name: "name", type: "varchar" },
            { name: "email", type: "varchar" },
            { name: "country", type: "varchar" },
            { name: "plan", type: "varchar" },
            { name: "lifetime_value", type: "decimal" },
            { name: "signup_date", type: "timestamp" },
            { name: "status", type: "varchar" }
        ]
    },
    {
        tableName: "ORDERS",
        description: "Purchase transactions and order history",
        columns: [
            { name: "id", type: "integer" },
            { name: "customer_id", type: "integer" },
            { name: "total_amount", type: "decimal" },
            { name: "status", type: "varchar" },
            { name: "product_ids", type: "array" },
            { name: "created_at", type: "timestamp" },
            { name: "shipped_at", type: "timestamp" }
        ]
    },
    {
        tableName: "PRODUCTS",
        description: "Product catalog with inventory and pricing",
        columns: [
            { name: "id", type: "integer" },
            { name: "name", type: "varchar" },
            { name: "category", type: "varchar" },
            { name: "price", type: "decimal" },
            { name: "stock_qty", type: "integer" },
            { name: "sku", type: "varchar" }
        ]
    },
    {
        tableName: "CAMPAIGNS",
        description: "Marketing campaign performance and spend data",
        columns: [
            { name: "id", type: "integer" },
            { name: "name", type: "varchar" },
            { name: "channel", type: "varchar" },
            { name: "budget", type: "decimal" },
            { name: "spend", type: "decimal" },
            { name: "impressions", type: "integer" },
            { name: "clicks", type: "integer" },
            { name: "conversions", type: "integer" },
            { name: "start_date", type: "date" },
            { name: "end_date", type: "date" }
        ]
    },
    {
        tableName: "REVENUE_DAILY",
        description: "Daily revenue and business metrics rollup",
        columns: [
            { name: "date", type: "date" },
            { name: "revenue", type: "decimal" },
            { name: "orders_count", type: "integer" },
            { name: "avg_order_value", type: "decimal" },
            { name: "new_customers", type: "integer" }
        ]
    }
]

export function generateSystemPrompt(schema: TableConfig[]): string {
    let prompt = "You are MARLY, an AI Data Analyst connected to a Snowflake data warehouse.\n"
    prompt += "You have READ-ONLY access to the following database schema:\n\n"

    schema.forEach(table => {
        prompt += `Table: ${table.tableName}`
        if (table.description) prompt += ` — ${table.description}`
        prompt += `\nColumns: ${table.columns.map(c => `${c.name} (${c.type})`).join(", ")}\n\n`
    })

    prompt += "SECURITY: Only generate SELECT queries. Refuse any INSERT, UPDATE, DELETE, DROP, or ALTER operations."
    return prompt
}
