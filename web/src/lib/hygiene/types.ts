export interface DuplicateRecord {
    id: string
    [key: string]: any
}

export interface DuplicateGroup {
    id: string
    table: string
    confidenceScore: number
    reasoning: string
    records: DuplicateRecord[]
    // Fields that the AI identified as conflicting (e.g. ['name', 'company'])
    conflictingFields: string[] 
}

export interface HygieneAnalysisResult {
    totalRecordsAnalyzed: number
    duplicateGroupsFound: number
    healthScore: number
    groups: DuplicateGroup[]
}
