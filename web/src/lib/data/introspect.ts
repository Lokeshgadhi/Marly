// This would typically run on the server (Node.js) using 'pg' driver
// For this frontend-focused demo, we'll simulate the output structure.

export interface TableConfig {
    tableName: string
    columns: { name: string, type: string }[]
}

export const MOCK_SCHEMA_DEFINITIONS: TableConfig[] = [
    {
        tableName: "users",
        columns: [
            { name: "id", type: "integer" },
            { name: "name", type: "varchar" },
            { name: "email", type: "varchar" },
            { name: "country", type: "varchar" },
            { name: "plan", type: "varchar" }
        ]
    },
    {
        tableName: "orders",
        columns: [
            { name: "id", type: "integer" },
            { name: "user_id", type: "integer" },
            { name: "total_amount", type: "decimal" },
            { name: "status", type: "varchar" },
            { name: "created_at", type: "timestamp" }
        ]
    },
    {
        tableName: "products",
        columns: [
            { name: "id", type: "integer" },
            { name: "name", type: "varchar" },
            { name: "price", type: "decimal" },
            { name: "stock", type: "integer" }
        ]
    }
]

export function generateSystemPrompt(schema: TableConfig[]): string {
    let prompt = "You are MARLY, an AI Data Analyst. \n"
    prompt += "You have access to the following database schema:\n\n"

    schema.forEach(table => {
        prompt += `Table: ${table.tableName}\n`
        prompt += `Columns: ${table.columns.map(c => `${c.name} (${c.type})`).join(", ")}\n\n`
    })

    prompt += "When asked a question, generate a SQL query if necessary, or answer from your knowledge."
    return prompt
}
