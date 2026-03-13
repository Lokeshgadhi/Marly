import { TableConfig } from './introspect';
import { LLMFactory } from '../llm/factory';
import { LLMMessage } from '../llm/types';

export interface EnhancedTableConfig extends TableConfig {
    humanName?: string;
    description?: string;
    columns: { name: string, type: string, description?: string }[];
}

export async function enrichSchema(schema: TableConfig[]): Promise<EnhancedTableConfig[]> {
    const provider = LLMFactory.getProvider();

    // Construct a prompt for the LLM
    const schemaText = schema.map(t =>
        `Table: ${t.tableName}\nColumns: ${t.columns.map(c => c.name).join(', ')}`
    ).join('\n\n');

    const prompt = `
    You are an expert Data Steward. 
    Analyze the following database schema and provide a user-friendly "Human Name" and a "Description" for each table.
    Also provide a brief description for each column if the name isn't self-explanatory.
    
    Return the result strictly as a JSON array of objects with this structure:
    {
        "tableName": "original_name",
        "humanName": "Readable Name",
        "description": "What this table stores",
        "columns": [
            { "name": "col_name", "description": "col description" }
        ]
    }

    Schema:
    ${schemaText}
    `;

    const messages: LLMMessage[] = [
        { role: 'system', content: 'You are a helpful JSON generator.' },
        { role: 'user', content: prompt }
    ];

    try {
        const response = await provider.chat(messages);
        const jsonContent = response.content.replace(/```json/g, '').replace(/```/g, '').trim();
        const enrichedData = JSON.parse(jsonContent);

        // Merge enriched data with original schema to ensure type safety
        return schema.map(table => {
            const enrichedTable = enrichedData.find((e: any) => e.tableName === table.tableName);
            return {
                ...table,
                humanName: enrichedTable?.humanName || table.tableName,
                description: enrichedTable?.description || '',
                columns: table.columns.map(col => {
                    const enrichedCol = enrichedTable?.columns?.find((c: any) => c.name === col.name);
                    return {
                        ...col,
                        description: enrichedCol?.description || ''
                    };
                })
            };
        });

    } catch (error) {
        console.error("AI Enrichment Failed:", error);
        // Fallback to original schema if AI fails
        return schema.map(t => ({ ...t, humanName: t.tableName, description: 'Auto-description unavailable' }));
    }
}
