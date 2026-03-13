import { createClient } from "@supabase/supabase-js"
import { MOCK_SCHEMA_DEFINITIONS } from "@/lib/data/introspect"
import { MockDataEngine } from "@/lib/demo/mockDataEngine"

interface Config {
    supabaseUrl: string
    supabaseKey: string
    tableName?: string
}

export class KnowledgeEngine {
    private client: any
    private table: string
    private mockEngine: MockDataEngine | null = null
    private isMockMode: boolean

    constructor(config: Config) {
        if (!config.supabaseUrl || config.supabaseUrl === "https://mock.supabase.co" || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
            this.isMockMode = true
            this.mockEngine = new MockDataEngine()
        } else {
            this.isMockMode = false
            this.client = createClient(config.supabaseUrl, config.supabaseKey)
        }
        this.table = config.tableName || "schema_embeddings"
    }

    /**
     * Search for relevant schema context based on a natural language query.
     */
    async search(query: string, limit: number = 5): Promise<string[]> {
        if (this.isMockMode && this.mockEngine) {
            return this.mockEngine.search(query)
        }

        // For MOCK/LOCAL mode where data is simple: Simple keyword matching against the schema definitions
        console.log(`[KnowledgeEngine] Searching for: "${query}"`)

        const relevantTables = MOCK_SCHEMA_DEFINITIONS.filter(table => {
            const q = query.toLowerCase()
            return table.tableName.toLowerCase().includes(q) ||
                table.columns.some(c => c.name.toLowerCase().includes(q)) ||
                (table.description && table.description.toLowerCase().includes(q))
        })

        // If no specifically matched tables found, return general matched or all (small schema)
        const results = (relevantTables.length > 0 ? relevantTables : MOCK_SCHEMA_DEFINITIONS)
            .map(t => {
                const cols = t.columns.map(c => `${c.name} (${c.type})`).join(", ")
                return `Table: ${t.tableName}${t.description ? ` (${t.description})` : ""} | Columns: ${cols}`
            })

        return results
    }

    /**
     * Index a new schema description into the vector store.
     */
    async indexSchema(schemaText: string, metadata: any) {
        console.log(`[KnowledgeEngine] Indexing: ${schemaText.substring(0, 50)}...`)
        // Real impl: Generate embedding -> Insert into 'schema_embeddings' table
        return true
    }
}
