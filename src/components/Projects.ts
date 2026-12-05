import type { Project } from "../types/project";
import project1Src from "../img/project-1.png";
import project2Src from "../img/project-2.png";
import project3Src from "../img/project-3.png";
import strategic2Src from "../img/strategic-2.png";

export const projects: Project[] = [
  /*{
    id: 1,
    title: "From Fragmented Metrics to Decision Infrastructure: An Analytics Maturity Curve",
    description: "Presented this analytics maturity curve to senior leadership to show the value added as organizations move from fragmented, report-level logic to a governed analytics environment where trusted data is built directly into decision-making. The progression is not just about upgrading the technology with a modern platform; it is about centralizing business logic, creating reusable architecture, and building enough trust in the data so that leaders can spend less time debating numbers and more time acting on them.",
    results: "This curve shows what analytics transformation looks like as it progresses through the main stages and connects the analytics product strategy of reusable architecture back to business outcomes. Standardized, trusted data leads to faster decisions, better alignment across teams, fewer reporting bottlenecks, and greater confidence that strategic decisions are based on consistent information.",
    image: strategic2Src.src,
    tags: ["Analytics Transformation", "Decision Enablement"],
    featured: false
  },*/
  {
    id: 2,
    title: "From Data Ingestion to Revenue Analytics End-to-End Github Demo",
    description: "",
    results: "",
    image: project3Src.src,
    tags: ["Analytics Engineering", "Business Analytics"],
    featured: true  
  },
  {
    id: 3,
    title: "From Fragmented Reporting to Shared Analytics Architecture",
    description: "I supported a large-scale migration of 50+ Power BI and Power Platform solutions from SQL Server to Snowflake across business-critical accounting and ERP workflows. I took this as an opportunity to centralize and use GenAI to analyze transformation logic across overlapping Power BI reports, identifying repeated code patterns and recommending which logic belonged upstream as reusable Snowflake views and stored procedures. Now 15 downstream revenue reports use consistent and standardized business logic that the finance teams can better trust for their measures and metrics for financial analysis.",
    results: "The AI-assisted analysis surfaced duplicated transformation logic across reports and directly informed a new shared transformation layer: reusable Snowflake views and stored procedures that replaced scattered, report-level SQL. This reduced redundant logic, lowered the risk of inconsistent business rules across reports, and gave the team a single governed source of truth for core transformations going forward.",
    image: project2Src.src,
    tags: ["Analytics Modernization", "Cloud Platform Migration"],
    featured: true
  },
  {
    id: 4,
    title: "From Manual Reconciliation to a Financial Analysis Application",
    description: "The finance team’s fiscal close process required up to eight hours each month to reconcile transactional balances between the SAP ERP and the payables system. Partnering directly with finance stakeholders, I gathered requirements to design and develop an automated solution from end to end to replace the manual process. The Python data pipeline standardizes the source data, applies the required reconciliation logic, and preserves historical transactions for analysis. The Python API application enables finance leaders to serve themselves to get the data they need to investigate variances, make controlled updates, and export results independently for timely financial analysis, with all changes and approvals captured in an audit trail.",
    results: "The process dropped from up to eight hours of manual reconciliation each close to an automated self-service workflow. Finance leaders can now review, filter, and export their own analysis directly from the app, while centralized logic applies the same business rules each cycle. Every edit and approval is captured in the audit trail, reducing manual work and improving control.",
    image: project1Src.src,
    tags: ["Self-Service Analytics Product", "End-To-End Data Solution"],
    featured: true
  }
];
