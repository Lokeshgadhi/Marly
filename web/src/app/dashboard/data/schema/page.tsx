import { SchemaEditor } from "@/components/dashboard/data/SchemaEditor"
import { MOCK_SCHEMA_DEFINITIONS } from "@/lib/data/introspect"

// In a real app, we would fetch the stored schema from the database
const INITIAL_SCHEMA = MOCK_SCHEMA_DEFINITIONS.map(t => ({
    ...t,
    humanName: t.tableName,
    description: '',
    columns: t.columns.map(c => ({ ...c, description: '' }))
}))

export default function SchemaPage() {
    return (
        <div className="p-8 max-w-7xl mx-auto">
            <SchemaEditor initialSchema={INITIAL_SCHEMA} />
        </div>
    )
}
