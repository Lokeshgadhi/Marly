# User Journey: Connect Data (Wizard Flow)

## Overview
The "Connect Data" feature is a critical onboarding step. It must be seamless, "wizard-like" (Next -> Next -> Finish), and robust.

## Flow Stages

### 1. Source Selection (The "Menu")
-   **UI**: A visually appealing grid of integration cards.
-   **Visuals**: High-quality icons for BigQuery, PostgreSQL, Salesforce, HubSpot, Snowflake.
-   **Interaction**: User clicks a card -> "Next" button activates.

### 2. Authentication (The "Handshake")
**Dynamic Form rendering based on selection:**

| Source | Auth Method | UI Requirements |
| :--- | :--- | :--- |
| **PostgreSQL** | Credentials | Inputs: Host, Port, Database, Username, Password, SSL Toggle. |
| **BigQuery** | Service Account | File Upload Area (drag & drop JSON) OR Text Area for JSON. Link to "How to get keys". |
| **Salesforce** | OAuth2 | "Connect with Salesforce" Button (Redirects to SF Login). |
| **CSV/Excel** | File Upload | Drag & Drop Zone. |

### 3. Configuration (The "Scope")
-   **UI**: Tree view or Checkbox list of available Schemas/Tables.
-   **Action**: User selects which data MARLY should index.
-   **Intelligence**: "Select All" or "Recommended" (AI guesses important tables).

### 4. Verification (The "Test")
-   **UI**: Loading spinner (Green pulsing).
-   **Action**: System runs `SELECT 1` or fetches metadata.
-   **Success**: Green Checkmark Animation. "Connection Successful".
-   **Failure**: Red error with *clear* debugging instructions (e.g., "Check allowlist IP").

### 5. Indexing (The "Learning")
-   **UI**: Progress bar: "Reading Schema...", "Generating Embeddings...", "Ready".
-   **Background**: Schema introspection runs -> Descriptions generated -> Vector Store updated.

## visual_specs
-   **Transitions**: Framer Motion `AnimatePresence` for sliding wizard steps (Right to Left).
-   **Feedback**: Toast notifications for each step.
-   **Error Handling**: Form validation inline (zod schema).
