export interface Metric {
    id: string;
    name: string;
    description: string;
    sqlLogic: string; // The SQL fragment or concept the AI should use
    tags?: string[];
}

export const MOCK_METRICS: Metric[] = [
    {
        id: "churn_rate",
        name: "Churn Rate",
        description: "Percentage of customers who cancelled their subscription in the last 30 days.",
        sqlLogic: "COUNT(users WHERE status='cancelled' AND updated_at > NOW() - INTERVAL '30 days') / COUNT(total_users)",
        tags: ["retention", "key-metric"]
    },
    {
        id: "ltv",
        name: "Lifetime Value (LTV)",
        description: "Average revenue generated per customer over their entire relationship.",
        sqlLogic: "AVG(SUM(orders.total_amount) GROUP BY user_id)",
        tags: ["revenue", "key-metric"]
    },
    {
        id: "cac",
        name: "Customer Acquisition Cost (CAC)",
        description: "Total marketing spend divided by number of new customers.",
        sqlLogic: "marketing_spend / new_customers_count",
        tags: ["growth", "finance"]
    }
]

export const getMetrics = async (): Promise<Metric[]> => {
    // In a real app, this would fetch from the database (Postgres or Vector Store)
    return MOCK_METRICS;
}
