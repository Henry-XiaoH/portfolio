export const projects = [
  {
    title: "Blockchain Transaction Platform",
    category: "Fintech / Backend",
    description: "High-throughput digital exchange platform built with a microservices architecture.",
    tags: ["Java", "Spring Boot", "Kafka", "Blockchain", "MySQL"],
    details: [
      "Developed a robust backend handling thousands of daily transactions with 99.9% reliability.",
      "Optimized REST APIs and database queries, improving throughput by 25% and reducing latency to sub-second levels.",
      "Implemented automated monitoring for API and database layers to reduce mean time to recovery (MTTR)."
    ]
  },
  {
    title: "Enterprise OA & Purchasing System",
    category: "Enterprise Software",
    description: "Support and modernization of mission-critical office automation and procurement systems.",
    tags: ["Java", "Spring Boot", "Docker", "Kubernetes", "Microservices"],
    details: [
      "Modernized legacy modules by migrating to a Spring Boot microservices architecture on K8s.",
      "Reduced incident recovery time by 30% through improved observability and alerting pipelines.",
      "Enforced secure coding standards and performed regular security audits to ensure compliance."
    ]
  },
  {
    title: "Retail Analytics & POS Integration",
    category: "Business Intelligence",
    description: "Data warehousing and reporting solutions for major supermarket chains, migrating legacy POS modules to scalable architecture.",
    tags: ["Java", "Spring", "SQL", "BI", "Data Warehousing"],
    details: [
      "Spearheaded POS integration projects improving decision-making efficiency by 40% through real-time analytics.",
      "Migrated legacy monolithic modules to a modern Spring-based service architecture.",
      "Optimized complex SQL stored procedures for high-performance reporting and analytical modules."
    ]
  },
  {
    title: "Vulnerability Assessment Lab",
    category: "Cybersecurity",
    description: "In-depth security analysis of Kubernetes dashboard and network protocols using industry-standard tools.",
    tags: ["SonarQube", "Semgrep", "ZAP", "Wireshark", "Kubernetes"],
    details: [
      "Analyzed code security risks in the Kubernetes dashboard using static analysis (SAST) with SonarQube and Semgrep.",
      "Conducted dynamic analysis (DAST) using OWASP ZAP and Wireshark to identify network and protocol-level vulnerabilities.",
      "Documented all findings with severity ratings and detailed remediation suggestions."
    ]
  },
  {
    title: "OWASP Juice Shop Exploitation",
    category: "Web Security",
    description: "Comprehensive penetration testing and exploitation lab covering the OWASP Top 10 vulnerabilities.",
    tags: ["Burp Suite", "SQL Injection", "XSS", "Penetration Testing"],
    details: [
      "Successfully identified and exploited 20+ security challenges, including SQL Injection, Cross-Site Scripting (XSS), and Broken Access Control.",
      "Utilized Burp Suite for request interception, manual payload crafting, and bypassing client-side controls.",
      "Authored detailed proof-of-concept (PoC) reports with impact analysis and mitigation recommendations."
    ]
  },
  {
    title: "VPN Configuration Lab (pfSense)",
    category: "Network Security",
    description: "Simulated enterprise network environment featuring secure site-to-site and remote access tunnels.",
    tags: ["pfSense", "IPSec", "OpenVPN", "Networking"],
    details: [
      "Configured and maintained multiple VPN types: IPSec, OpenVPN, and L2TP/IPSec using pfSense.",
      "Established secure site-to-site tunnels and remote access solutions for encrypted internal communication.",
      "Troubleshot connectivity, encryption, and routing issues to ensure secure access."
    ]
  }
];
