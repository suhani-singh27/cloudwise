# CloudWise ☁️

### Intelligent Cloud Service Recommendation and Cost Optimization Platform

CloudWise is a cloud advisory platform that analyses application workloads, recommends suitable cloud service and deployment models, compares estimated infrastructure costs, and simulates elastic scaling behaviour.

It helps developers and organisations make informed cloud infrastructure decisions using predefined decision rules and transparent cost calculations.

---

## 1. Problem Statement

Choosing an appropriate cloud infrastructure is difficult because organisations must consider:

- Application workload and traffic patterns.
- Infrastructure and operating system requirements.
- Data residency and security restrictions.
- Monthly infrastructure costs.
- Resource utilisation and scalability.
- Performance and Service Level Agreement (SLA) requirements.

CloudWise addresses these challenges through workload analysis, cloud recommendations, cost estimation, and elasticity simulation.

---

## 2. Key Features

### Cloud Recommendation Engine
- Recommends IaaS, PaaS, or SaaS.
- Recommends Public, Private, or Hybrid Cloud.
- Provides explanations for every recommendation.
- Uses predefined decision rules.

### Workload Configuration
- Configure number of users.
- Specify storage requirements.
- Specify monthly data transfer.
- Enter a 24-hour traffic pattern.
- Choose predefined College ERP and Food Delivery traffic templates.
- Configure OS-level control and campus data restrictions.

### Monthly Cost Comparison
Compares five cloud pricing approaches:

- On-demand IaaS.
- Reserved IaaS.
- PaaS.
- SaaS.
- On-premise infrastructure.

Displays compute, storage, and data transfer costs separately.

### Elasticity Simulator
- Calculates required instances for every hour.
- Simulates automatic scaling.
- Models a one-hour scale-up delay.
- Compares dynamic and fixed provisioning.
- Calculates over-provisioning waste.
- Estimates money saved through scaling.
- Identifies SLA breach hours.
- Displays hourly instance requirements using charts.

### Scenario Management
- Save workload configurations and estimates.
- Store scenarios in a cloud database.
- Generate shareable scenario URLs.
- Compare two saved scenarios side by side.
- Identify the cheapest suitable pricing option.

### REST API
- Generate cloud estimates through an API.
- Receive recommendation, cost, and scaling results as JSON.

---

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and API routes |
| React | User interface |
| JavaScript | Application logic |
| Tailwind CSS | Styling |
| Recharts | Elasticity visualisation |
| Neon PostgreSQL | Cloud database |
| Node.js | JavaScript runtime |
| Vercel | Deployment platform |

---

## 4. System Architecture

```mermaid
flowchart TD
    A[User] --> B[CloudWise Dashboard]

    B --> C[Workload Configuration]
    C --> D[Estimate API]

    D --> E[Cloud Recommendation Engine]
    D --> F[Cost Calculation Engine]
    D --> G[Elasticity Simulation Engine]

    E --> H[Recommendation Results]
    F --> I[Monthly Cost Comparison]
    G --> J[Elasticity Charts and Metrics]

    H --> K[Results Dashboard]
    I --> K
    J --> K

    K --> L[Save Scenario API]
    L --> M[(Neon PostgreSQL)]

    M --> N[Scenario Detail Page]
    M --> O[Scenario Comparison Page]
cloudwise/
│
├── app/
│   ├── api/
│   │   ├── estimate/
│   │   │   └── route.js
│   │   ├── scenarios/
│   │   │   ├── route.js
│   │   │   └── [id]/
│   │   │       └── route.js
│   │   └── health/
│   │       └── route.js
│   │
│   ├── compare/
│   │   └── page.js
│   │
│   ├── how-we-decide/
│   │   └── page.js
│   │
│   ├── scenario/
│   │   └── [id]/
│   │       └── page.js
│   │
│   ├── page.js
│   └── layout.js
│
├── components/
│   └── ElasticityChart.js
│
├── config/
│   ├── params.js
│   └── rateCard.js
│
├── lib/
│   ├── costs.js
│   ├── db.js
│   ├── engine.js
│   ├── recommend.js
│   ├── scaling.js
│   ├── templates.js
│   └── schema.sql
│
├── public/
├── .env.example
├── .gitignore
├── package.json
└── README.md
## 5. Cloud Recommendation Methodology
CloudWise uses predefined decision rules.
Service Model Selection
Condition    Recommendation
OS-level control required    IaaS
No OS-level control and suitable ready-made software available    SaaS
No OS-level control and no suitable SaaS selected    PaaS
Decision priority:
1. Check OS-level control.
2. If OS control is required, recommend IaaS.
3. Otherwise, check SaaS suitability.
4. If suitable SaaS is available, recommend SaaS.
5. Otherwise, recommend PaaS.
Deployment Model Selection
Condition    Recommendation
Campus data restriction and hybrid deployment requested    Hybrid Cloud
Campus data restriction without hybrid deployment    Private Cloud
No campus data restriction    Public Cloud
These rules are implemented in lib/recommend.js.
## 6. Cost Calculation Methodology
CloudWise estimates monthly infrastructure costs using a predefined rate card.
IaaS Pricing
Instance    vCPU    RAM    Capacity    Hourly Cost
Small    2    4 GB    100 req/s    ₹4
Medium    4    8 GB    200 req/s    ₹8
Large    8    16 GB    400 req/s    ₹16
Other Pricing
Resource    Cost
Reserved IaaS discount    40%
PaaS instance    ₹6/hour
PaaS capacity    150 req/s
SaaS    ₹150/user/month
Storage    ₹2/GB/month
Data transfer out    ₹5/GB
On-Premise Pricing
Component    Cost
Initial server cost    ₹2,40,000
Amortization period    36 months
Monthly power and upkeep    ₹3,000
Monthly capital amortization:
₹2,40,000 / 36 = ₹6,666.67

Monthly on-premise compute cost:
₹6,666.67 + ₹3,000 = ₹9,666.67

Monthly Cost Formula
Monthly Cost =
Compute Cost + Storage Cost + Transfer Cost

For IaaS and PaaS, compute costs are estimated using the hourly instance requirements across a representative 24-hour traffic pattern, repeated over 30 days.

Reserved IaaS is calculated using peak instance requirements for all 720 monthly hours, with a 40% discount.

SaaS is calculated using the number of users and monthly subscription cost.

On-premise infrastructure uses the amortized server cost and monthly upkeep.

These are illustrative estimates based on the project's predefined pricing assumptions, not live cloud-provider quotations.
## 7. Elasticity Simulation Methodology
CloudWise simulates application scaling using the selected 24-hour traffic pattern.
System Parameters
Parameter    Value
Target utilisation    70%
Minimum instances    1
Scale-up delay    1 hour
Simulation duration    24 hours
Billing month    30 days
Required Instance Calculation
Required Instances =
max(1, ceil(Requests per Second /
(Instance Capacity × 0.70)))

For example, if traffic is 150 requests/second and instance capacity is 100 requests/second:
Required Instances =
ceil(150 / (100 × 0.70))

= ceil(2.14)

= 3 instances

Scaling Behaviour
- At the beginning of the simulation, one minimum instance is active.
- Scale-up takes one hour.
- Scale-down happens immediately.
- Required instances and active instances are tracked separately.
Fixed Provisioning
Fixed provisioning maintains enough instances to handle the peak traffic throughout the day.
Fixed Instance Hours =
Peak Instances × 24

Dynamic Provisioning
Dynamic Instance Hours =
Sum of Active Instances Across 24 Hours

Money Saved
Money Saved =
Fixed Provisioning Cost - Dynamic Provisioning Cost

Over-Provisioning Waste
Waste Percentage =
((Fixed Instance Hours - Dynamic Instance Hours)
 / Fixed Instance Hours) × 100

SLA Breach Detection
An SLA breach is recorded when:
Traffic > Active Instances × Capacity × 0.70

The simulator identifies the hours when active capacity cannot meet the expected workload.

The simulation is a simplified model and does not represent a production cloud autoscaling controller.
## 8. REST API Documentation
Generate Cloud Estimate
Endpoint
POST /api/estimate

Content-Type
application/json

Example Request
{
  "users": 100,
  "storageGB": 50,
  "dataOutGB": 20,
  "needsOSControl": false,
  "dataMustStayOnCampus": false,
  "canUseOffTheShelfSaaS": false,
  "needsHybridDeployment": false,
  "traffic": [
    5, 3, 2, 2, 3, 5,
    15, 40, 80, 120, 150, 100,
    70, 90, 130, 150, 100, 50,
    25, 15, 10, 8, 6, 5
  ]
}

The traffic array must contain 24 hourly request-rate values.
Successful Response
{
  "success": true,
  "result": {
    "recommendation": {
      "serviceModel": "PaaS",
      "serviceReason": "PaaS is recommended because the application needs a managed platform without requiring OS-level control.",
      "deploymentModel": "Public Cloud",
      "deploymentReason": "Public Cloud is recommended because there is no campus data-residency restriction."
    },
    "costs": {},
    "scaling": {}
  }
}

The costs and scaling objects contain the detailed calculated results.
Error Response
{
  "success": false,
  "error": "Invalid workload data."
}

Invalid requests return an HTTP 400 response.
Additional API Endpoints
Method    Endpoint    Purpose
POST    /api/estimate    Generate workload estimate
GET    /api/scenarios    Retrieve saved scenarios
POST    /api/scenarios    Save a scenario
GET    /api/scenarios/[id]    Retrieve a scenario by ID
GET    /api/health    Check API health
## 9. Installation and Setup
Prerequisites
- Node.js
- npm
- Git
- Neon PostgreSQL account
Step 1: Clone the Repository
git clone https://github.com/suhani-singh27/cloudwise.git

cd cloudwise

Step 2: Install Dependencies
npm install

Step 3: Configure Environment Variables
Create a .env.local file in the project root.

Add your Neon PostgreSQL connection string:
DATABASE_URL=your_neon_database_connection_string

Never commit .env.local or expose database credentials.
Step 4: Set Up the Database
Open your Neon SQL Editor.

Execute the SQL statements from:
lib/schema.sql

This creates the scenario and scenario comparison tables.
Step 5: Start the Development Server
npm run dev

Open:
http://localhost:3000

## 10. Future Improvements
- Integration with real cloud-provider pricing APIs.
- AI-powered workload descriptions and recommendations.
- More advanced autoscaling algorithms.
- Real-time monitoring and performance metrics.
- PDF export of cloud recommendation reports.
- More detailed cost optimisation and break-even analysis.
- Advanced security and compliance recommendations.
## 11. Disclaimer
CloudWise is an educational cloud advisory and simulation project.

Its recommendations and cost estimates are based on predefined rules and illustrative pricing assumptions. Actual cloud infrastructure costs and performance may vary depending on the provider, region, configuration, workload, and applicable pricing policies.
## 12. Author
Suhani Singh

B.Tech Computer Science and Engineering

GitHub: https://github.com/suhani-singh27
CloudWise - Making Cloud Decisions Smarter.