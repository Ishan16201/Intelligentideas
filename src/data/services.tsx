import React from "react";
import { BarChart3, Rocket, Target, ShieldCheck, Lightbulb, Globe } from "lucide-react";

export interface ServiceData {
  slug: string;
  title: string;
  tagline: string;
  icon: React.ReactNode;
  intro: string[];
  sections: {
    heading?: string;
    points: { title: string; desc: string }[];
  }[];
  outro: string;
}

export const servicesData: ServiceData[] = [
  {
    slug: "profit-centre-management",
    title: "Profit Centre Management",
    tagline: "Transforming performance into profitability.",
    icon: <BarChart3 className="w-10 h-10 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />,
    intro: [
      "Sustainable profit isn’t a by-product of success — it’s the foundation of it.",
      "Our Profit Centre Management practice helps businesses uncover hidden opportunities, optimize operations, and build profit-driven strategies that last."
    ],
    sections: [
      {
        heading: "Our expertise includes:",
        points: [
          { title: "Comprehensive Financial Analysis", desc: "Deep-dive assessments of performance metrics and financial statements to identify where profit potential lies untapped." },
          { title: "Strategic Cost Optimization", desc: "Reducing inefficiencies while preserving quality and brand value." },
          { title: "Revenue Acceleration", desc: "Designing pricing, sales, and market strategies that maximize top-line growth." },
          { title: "Process Excellence", desc: "Streamlining workflows and eliminating redundancies to increase productivity and margin." },
          { title: "Performance Systems", desc: "Establishing data-driven dashboards that monitor profitability in real-time." },
          { title: "Capability Development", desc: "Equipping teams with profit-focused decision-making skills." }
        ]
      }
    ],
    outro: "We don’t just advise — we embed profitability into the DNA of your organization."
  },
  {
    slug: "greenfield-brownfield-startups",
    title: "Greenfield & Brownfield Startups",
    tagline: "From blueprint to breakthrough.",
    icon: <Rocket className="w-10 h-10 text-violet-500 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" />,
    intro: [
      "Whether you’re building from the ground up or reinventing existing assets, Intelligent Ideas helps you bring business vision to life with precision and purpose."
    ],
    sections: [
      {
        heading: "For Greenfield Startups, we provide:",
        points: [
          { title: "Market Intelligence & Feasibility", desc: "Assessing opportunity, demand, and viability before you invest." },
          { title: "Business Model Design", desc: "Crafting strategies, projections, and operational blueprints for success." },
          { title: "Regulatory & Compliance Navigation", desc: "Ensuring smooth clearances and legal readiness." },
          { title: "Funding Advisory", desc: "Guiding you in securing and managing capital efficiently." },
          { title: "Site Development Support", desc: "From selection to operational readiness." }
        ]
      },
      {
        heading: "For Brownfield Ventures, we ensure:",
        points: [
          { title: "Due Diligence & Asset Evaluation", desc: "Understanding potential and pitfalls of existing facilities." },
          { title: "Modernization & Revitalization", desc: "Upgrading infrastructure to match new business objectives." },
          { title: "Environmental Stewardship", desc: "Managing compliance and sustainability with foresight." },
          { title: "Seamless Integration", desc: "Aligning new operations within legacy systems through effective change management." }
        ]
      }
    ],
    outro: "Our goal is simple — to help you launch confidently, scale strategically, and sustain profitability."
  },
  {
    slug: "implementation-execution",
    title: "Implementation & Execution",
    tagline: "Turning strategy into success.",
    icon: <Target className="w-10 h-10 text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]" />,
    intro: [
      "Great strategies fail without flawless execution.",
      "At Intelligent Ideas, we ensure that every plan, initiative, and transformation delivers tangible outcomes."
    ],
    sections: [
      {
        heading: "Our services include:",
        points: [
          { title: "End-to-End Project Management", desc: "Delivering projects on time, within budget, and beyond expectations." },
          { title: "Operational Rollout", desc: "Translating strategic blueprints into real-world results." },
          { title: "Change Enablement", desc: "Driving alignment, adaptability, and adoption at every level." },
          { title: "Progress Tracking & Governance", desc: "Establishing systems for transparency and accountability." },
          { title: "Skill Enablement", desc: "Training teams to execute with excellence." },
          { title: "Stakeholder Communication", desc: "Ensuring clarity, confidence, and commitment throughout execution." }
        ]
      }
    ],
    outro: "With us, strategy doesn’t stay on paper — it becomes performance."
  },
  {
    slug: "business-continuity-planning",
    title: "Business Continuity Planning",
    tagline: "Resilience is the new competitive advantage.",
    icon: <ShieldCheck className="w-10 h-10 text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />,
    intro: [
      "Disruption is inevitable. Preparedness is optional — until it isn’t.",
      "Our Business Continuity experts help organizations anticipate risks, respond effectively, and recover stronger."
    ],
    sections: [
      {
        heading: "Our approach includes:",
        points: [
          { title: "Risk & Impact Assessment", desc: "Identifying vulnerabilities and mission-critical functions." },
          { title: "Continuity & Recovery Frameworks", desc: "Creating actionable plans to sustain essential operations during crises." },
          { title: "Crisis Leadership", desc: "Setting up communication protocols and command structures for decisive response." },
          { title: "IT Disaster Recovery", desc: "Ensuring data and system resilience with minimal downtime." },
          { title: "Training & Simulations", desc: "Preparing your teams to act — not react — under pressure." },
          { title: "Continuous Improvement", desc: "Evolving your continuity plans to stay ahead of emerging threats." }
        ]
      }
    ],
    outro: "We help you safeguard your people, assets, and reputation — so business never stops."
  },
  {
    slug: "product-service-enhancement",
    title: "Product & Service Enhancement",
    tagline: "Innovation that inspires loyalty and growth.",
    icon: <Lightbulb className="w-10 h-10 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />,
    intro: [
      "Staying competitive means staying relevant — and relevance comes from continuous innovation.",
      "We help organizations refine, reinvent, and reimagine their products and services to delight customers and dominate markets."
    ],
    sections: [
      {
        heading: "For Product Enhancement:",
        points: [
          { title: "Customer-Centric Research", desc: "Understanding what your market truly values." },
          { title: "Innovation & Design Thinking", desc: "Building products that solve problems and spark demand." },
          { title: "Faster Time-to-Market", desc: "Streamlining development cycles for efficiency and agility." },
          { title: "Experience Engineering", desc: "Enhancing usability, aesthetics, and emotional appeal." },
          { title: "Portfolio Optimization", desc: "Focusing on what drives the most impact — and phasing out what doesn’t." },
          { title: "Performance & Feedback Loops", desc: "Using data to iterate and improve continuously." }
        ]
      },
      {
        heading: "For Service Enhancement:",
        points: [
          { title: "Service Design Excellence", desc: "Crafting memorable, seamless, and scalable service experiences." },
          { title: "Operational Optimization", desc: "Reducing friction and improving delivery through process innovation." },
          { title: "Customer Delight Systems", desc: "Building loyalty through proactive and personalized service." },
          { title: "Strategic Roadmapping", desc: "Creating long-term service innovation plans for evolving market needs." }
        ]
      }
    ],
    outro: "At Intelligent Ideas, we don’t just improve products — we elevate brands."
  },
  {
    slug: "international-market-access",
    title: "International Market Access",
    tagline: "Empowering your business to go global.",
    icon: <Globe className="w-10 h-10 text-cyan-500 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />,
    intro: [
      "Crossing borders is more than logistics — it’s strategy, insight, and adaptability.",
      "We enable businesses to enter new markets with confidence, compliance, and competitive edge."
    ],
    sections: [
      {
        heading: "Our services include:",
        points: [
          { title: "Global Market Mapping", desc: "Identifying the most promising geographies for your product or service." },
          { title: "Regulatory Readiness", desc: "Navigating laws, certifications, and international standards seamlessly." },
          { title: "Entry Strategy Design", desc: "Selecting optimal modes — from direct presence to partnerships and franchises." },
          { title: "Localization Expertise", desc: "Adapting offerings to cultural and linguistic nuances." },
          { title: "Partner & Channel Development", desc: "Building relationships with trusted local collaborators." },
          { title: "Cross-Border Risk Mitigation", desc: "Managing political, financial, and operational uncertainties." },
          { title: "Brand Positioning & Market Launch", desc: "Executing high-impact go-to-market strategies that make your brand resonate abroad." }
        ]
      }
    ],
    outro: "From vision to multinational presence — we help you grow beyond borders."
  }
];
