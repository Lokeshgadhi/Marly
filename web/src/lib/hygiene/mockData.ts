import { HygieneAnalysisResult } from "./types"

export const MOCK_HYGIENE_DATA: HygieneAnalysisResult = {
    totalRecordsAnalyzed: 15420,
    duplicateGroupsFound: 3,
    healthScore: 85,
    groups: [
        {
            id: "grp_1001",
            table: "CUSTOMERS",
            confidenceScore: 98,
            reasoning: "High probability match. 'John Doe' and 'Jonathan Doe' share the exact same normalized email address. Furthermore, 'Google Inc' and 'Google' are semantically identical organizations.",
            conflictingFields: ["name", "company"],
            records: [
                {
                    id: "CUST-8492",
                    name: "John Doe",
                    email: "john.d@example.com",
                    company: "Google Inc.",
                    phone: "+1-555-0192",
                    country: "US"
                },
                {
                    id: "CUST-9104",
                    name: "Jonathan Doe",
                    email: "john.d@example.com",
                    company: "Google",
                    phone: null,
                    country: "United States"
                }
            ]
        },
        {
            id: "grp_1002",
            table: "CUSTOMERS",
            confidenceScore: 92,
            reasoning: "Phone numbers and names match exactly. Email domains are different but belong to the same corporate entity (acme.com and acmecorp.com).",
            conflictingFields: ["email", "plan"],
            records: [
                {
                    id: "CUST-2101",
                    name: "Sarah Jenkins",
                    email: "s.jenkins@acme.com",
                    company: "Acme Corp",
                    plan: "Premium",
                    country: "UK"
                },
                {
                    id: "CUST-4029",
                    name: "Sarah Jenkins",
                    email: "sarah@acmecorp.com",
                    company: "Acme Corp",
                    plan: "Free Trial",
                    country: "UK"
                }
            ]
        },
        {
            id: "grp_1003",
            table: "CUSTOMERS",
            confidenceScore: 87,
            reasoning: "Fuzzy name match (David Smith vs Dave Smyth) residing at the exact same physical address/company with similar purchase histories.",
            conflictingFields: ["name", "email", "country"],
            records: [
                {
                    id: "CUST-0094",
                    name: "David Smith",
                    email: "david.smith@yahoo.com",
                    company: "Freelance",
                    plan: "Standard",
                    country: "CA"
                },
                {
                    id: "CUST-0112",
                    name: "Dave Smyth",
                    email: "d.smyth99@gmail.com",
                    company: "Freelancer",
                    plan: "Standard",
                    country: "Canada"
                }
            ]
        }
    ]
}
