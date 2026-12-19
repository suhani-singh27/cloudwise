# CloudWise ☁️
### Intelligent Cloud Service Recommendation and Cost Optimization Platform

---

# 1. Project Overview

**Project Name:** CloudWise

**Student Name:** Suhani Singh

**Roll Number:** 2500320101192

**Problem Chosen:** Problem 2 – Service-Model and Cost Advisor

**Project Summary:** CloudWise recommends suitable cloud services, compares infrastructure costs, and simulates workload scaling.

### About the Project

CloudWise is an intelligent cloud advisory platform that analyses application workloads, recommends suitable cloud service and deployment models, compares estimated infrastructure costs, and simulates elastic scaling behaviour.

It helps developers and organisations make informed cloud infrastructure decisions using predefined decision rules, transparent cost calculations, and workload-based simulations.

### Key Features

- Workload configuration based on users, storage, and data transfer.
- Cloud service model recommendations: IaaS, PaaS, and SaaS.
- Deployment model recommendations: Public, Private, and Hybrid Cloud.
- Monthly infrastructure cost estimation.
- Comparison of different cloud service models.
- 24-hour traffic pattern simulation.
- Elastic scaling simulation with a one-hour scale-up delay.
- Fixed versus dynamic resource allocation comparison.
- Scenario saving and comparison.
- REST API endpoints for estimates and saved scenarios.

---

# 2. System Parameters

CloudWise uses the following predefined system parameters.

| Parameter | Value |
|---|---:|
| Target Utilisation | 70% |
| Minimum Instances | 1 |
| Scale-Up Delay | 1 hour |
| Hours per Month | 720 hours |
| Days per Month | 30 days |
| On-Premise Amortization Period | 36 months |

These parameters are defined in:

`config/params.js`

### CloudWise Rate Card

The application uses a predefined fictional ABES Cloud rate card for cost estimation.

| Service | Configuration | Cost |
|---|---|---:|
| IaaS Small VM | 2 vCPU, 4 GB RAM, 100 req/s | ₹4/hour |
| IaaS Medium VM | 4 vCPU, 8 GB RAM, 200 req/s | ₹8/hour |
| IaaS Large VM | 8 vCPU, 16 GB RAM, 400 req/s | ₹16/hour |
| PaaS Instance | 150 req/s capacity | ₹6/hour |
| SaaS | Per user | ₹150/month |
| On-Premise Server | One-time cost | ₹2,40,000 |
| On-Premise Maintenance | Monthly power and upkeep | ₹3,000/month |
| Storage | Per GB/month | ₹2 |
| Data Transfer | Per GB | ₹5 |

A 40% reserved-instance discount is applied to eligible IaaS configurations.

The rate card is defined in:

`config/rateCard.js`

---

# 3. Technical Architecture

## System Architecture Diagram

![CloudWise Architecture](public/cloudwise-architecture.png)

```mermaid
flowchart TD
    A[User / Browser] --> B[CloudWise Frontend]
    B --> C[Workload Configuration]
    C --> D[Next.js Estimate API]

    D --> E[Recommendation Engine]
    D --> F[Cost Calculation Engine]
    D --> G[Elasticity Simulator]

    E --> H[Estimate Results]
    F --> H
    G --> H

    H --> B

    B --> I[Scenario API]
    I --> J[(Neon PostgreSQL Database)]

    J --> K[Scenario Details]
    J --> L[Scenario Comparison]

    K --> B
    L --> B
```

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, JavaScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Backend | Next.js API Routes |
| Database | Neon PostgreSQL |
| Deployment | Vercel |
| Version Control | Git and GitHub |

## Infrastructure and Hosting

| Component | Service | Service Model | Where It Runs |
|---|---|---|---|
| Frontend | Vercel | PaaS | Vercel Cloud |
| Backend APIs | Vercel | PaaS | Vercel Cloud |
| Database | Neon PostgreSQL | PaaS | Neon Cloud |
| Scenario Storage | PostgreSQL JSONB | Managed database storage | Neon Cloud |

CloudWise uses PostgreSQL JSONB to store saved scenario data. It does not require a separate object storage service.

### Why These Cloud Service Models?

- **Frontend – PaaS:** Vercel provides managed application hosting and deployment without requiring manual server management.
- **Backend – PaaS:** Next.js API routes run as managed serverless functions on Vercel.
- **Database – PaaS:** Neon provides a managed PostgreSQL database without requiring manual database server administration.

### Recommendation Methodology

CloudWise uses predefined decision rules.

**Service Model Selection:**

- **IaaS:** Recommended when the application requires operating system-level control.
- **SaaS:** Recommended when ready-made software can fulfil the application's requirements.
- **PaaS:** Recommended when the application needs a managed development and deployment environment.

**Deployment Model Selection:**

- **Hybrid Cloud:** Recommended when hybrid deployment is required and data must remain on campus.
- **Private Cloud:** Recommended when data must remain on campus.
- **Public Cloud:** Recommended for applications without campus data restrictions.

### Cost Calculation Methodology

CloudWise estimates monthly infrastructure costs using:

- Compute instance hours.
- Storage requirements.
- Outgoing data transfer.
- Reserved-instance discounts.
- SaaS per-user pricing.
- On-premise amortization and maintenance.

All estimates are calculated using the predefined rate card.

### Elasticity Simulation

CloudWise simulates a 24-hour traffic pattern and calculates the number of instances required at different traffic levels.

The simulator uses:

- 70% target utilisation.
- Minimum one active instance.
- One-hour scale-up delay.
- Dynamic resource allocation.
- Fixed versus dynamic infrastructure cost comparison.

It also identifies possible SLA breaches when incoming traffic exceeds the available simulated capacity.

---

# 4. Proof of Zero Cost

CloudWise was developed and deployed using free-tier cloud services.

| Service | Plan Used | Purpose |
|---|---|---|
| Vercel | Hobby – Free | Frontend hosting, backend APIs, deployment |
| Neon | Free | PostgreSQL database |

### Cost Declaration

- Vercel Hobby Free tier was used.
- Neon Free tier was used.
- No payment card was entered for these services.
- No paid plan was started.
- No paid cloud infrastructure was intentionally provisioned for this project.

The project uses the free-tier services available for development and deployment.

---

# 5. Scaling to 800 Users

CloudWise is designed to analyse application workloads and simulate infrastructure scaling.

If 800 users access the application simultaneously, the actual performance will depend on the available hosting resources, database capacity, request volume, and platform limits.

### What Could Fail First?

The database may become a bottleneck first if many users simultaneously save or retrieve scenarios.

Other possible bottlenecks include:

- Backend API execution limits.
- Database connection limits.
- High concurrent request volume.
- Frontend and serverless function resource limits.

### How Can Elasticity Help?

CloudWise's simulated elasticity model demonstrates how infrastructure requirements change with workload traffic.

In a production deployment, scaling could be handled through:

1. Serverless functions that scale with incoming requests.
2. Additional application instances when demand increases.
3. Database connection pooling.
4. Database capacity upgrades when required.
5. Caching frequently accessed data.

The current implementation demonstrates scaling behaviour through simulation. It does not claim to have load-tested or verified 800 simultaneous users on its free-tier deployment.

---

# 6. Setup and API Documentation

## Prerequisites

- Node.js
- npm
- Git
- A Neon PostgreSQL database

## Local Setup

Clone the repository:

```bash
git clone https://github.com/suhani-singh27/cloudwise.git
```

Navigate into the project:

```bash
cd cloudwise
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root.

Add the following environment variable:

```env
DATABASE_URL=your_neon_database_connection_string
```

The repository includes `.env.example` containing the required variable name.

Configure the Neon PostgreSQL connection string in `.env.local`.

Run the database schema from:

`lib/schema.sql`

Start the development server:

```bash
npm run dev
```

Open:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/estimate` | Generates workload recommendations, cost estimates, and elasticity simulation |
| GET | `/api/scenarios` | Retrieves saved scenarios |
| POST | `/api/scenarios` | Saves a new scenario |
| GET | `/api/scenarios/[id]` | Retrieves a particular saved scenario |
| GET | `/api/health` | Returns API health information |
| GET | `/health` | Returns the required deployment health information |

---

# 7. Important Links

| Resource | Link |
|---|---|
| Live Application | https://cloudwise-j19e.vercel.app |
| Health Endpoint | https://cloudwise-j19e.vercel.app/health |
| GitHub Repository | https://github.com/suhani-singh27/cloudwise |
| Demo Video | https://youtube.com/shorts/zv3J8NJ7hlQ?si=pGXm3kgI3ftw-V-X |

---

# 8. Declaration

I hereby declare that CloudWise has been developed as part of the ABES Cloud Computing Hackathon.

The project implementation, testing, and deployment were carried out by me.

AI tools, including ChatGPT, were used for coding guidance, debugging assistance, understanding cloud computing concepts, reviewing application logic, and documentation assistance.

The project logic, configuration, and implementation were reviewed and tested during development.

**Developed by:** Suhani Singh

**Roll Number:** 2500320101192

**Project:** CloudWise
