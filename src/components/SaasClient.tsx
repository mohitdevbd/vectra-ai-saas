"use client";

import { useState, useMemo } from "react";
import {
  Cpu,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  ShieldCheck,
  Zap,
  Sparkles,
  Activity,
  Layers,
  Lock,
  Loader2,
  Check,
  TrendingUp,
} from "lucide-react";

type DemoTab = "forecast" | "risk" | "crm" | "exec";

const DEMO_TABS: Record<
  DemoTab,
  {
    label: string;
    headline: string;
    desc: string;
    metrics: { label: string; value: string; delta: string }[];
    logLines: string[];
  }
> = {
  forecast: {
    label: "AI Forecast Engine",
    headline: "96.4% Quarter-End Forecast Accuracy Across Multi-Region Pipelines",
    desc: "Ingests call transcripts, email sentiment, and stage velocity to replace subjective rep commit spreadsheets.",
    metrics: [
      { label: "Committed ARR", value: "$4.82M", delta: "+14.2% vs plan" },
      { label: "AI Confidence", value: "96.4%", delta: "±1.8% variance" },
      { label: "Slippage Prevented", value: "$610K", delta: "7 deals rescued" },
    ],
    logLines: [
      "[09:41:12] Synced 1,420 Gong calls + HubSpot deal stage events",
      "[09:41:14] Flagged Enterprise Deal #402 (Acme Corp) — Champion silent 9 days",
      "[09:41:15] Auto-drafted exec re-engagement sequence -> Slack #revops-alerts",
    ],
  },
  risk: {
    label: "Deal Risk Radar",
    headline: "Detect Silent Champions & Procurement Bottlenecks 21 Days Early",
    desc: "Monitors multi-threading depth, competitor mentions, and legal redline velocity in real time.",
    metrics: [
      { label: "At-Risk Pipeline", value: "$340K", delta: "3 active alerts" },
      { label: "Avg Multi-Thread", value: "4.6 contacts", delta: "+1.9x win rate" },
      { label: "Early Warning", value: "21 days", delta: "before close date" },
    ],
    logLines: [
      "[11:04:02] Competitor 'LegacyCRM' mentioned 3x in discovery call",
      "[11:04:03] Security questionnaire delayed > 5 business days",
      "[11:04:05] Battlecard & SOC2 pack attached automatically to rep thread",
    ],
  },
  crm: {
    label: "Zero-Touch CRM Sync",
    headline: "Eliminate 6.5 Hours/Week of Manual Salesforce & HubSpot Data Entry",
    desc: "Automatically updates MEDDPICC fields, next steps, and contact roles straight from Zoom and Slack.",
    metrics: [
      { label: "Fields Auto-Filled", value: "18,490", delta: "this month" },
      { label: "Rep Time Saved", value: "6.5 hrs/wk", delta: "per AE" },
      { label: "CRM Hygiene Score", value: "99.1%", delta: "up from 54%" },
    ],
    logLines: [
      "[14:22:18] Extracted MEDDPICC Economic Buyer from Zoom transcript",
      "[14:22:19] Updated Salesforce Opportunity fields (0 manual clicks)",
      "[14:22:20] Verified schema integrity — 0 duplicate records created",
    ],
  },
  exec: {
    label: "Board Briefings",
    headline: "One-Click Investor & Board Revenue Narratives With Live Citations",
    desc: "Generates structured AEO-grade executive summaries with drill-down attribution to every won or lost deal.",
    metrics: [
      { label: "Net Dollar Retention", value: "128%", delta: "+6% YoY" },
      { label: "CAC Payback", value: "9.4 mos", delta: "-2.1 mos" },
      { label: "Board Prep Time", value: "4 mins", delta: "vs 12 hrs manual" },
    ],
    logLines: [
      "[16:00:01] Compiled Q4 Cohort Retention & Win/Loss Attribution Matrix",
      "[16:00:02] Verified SQL warehouse parity with Snowflake + Stripe Billing",
      "[16:00:04] Exported interactive executive link for Series B Board Deck",
    ],
  },
};

export default function SaasClient() {
  const [activeTab, setActiveTab] = useState<DemoTab>("forecast");
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [reps, setReps] = useState(25);
  const [acv, setAcv] = useState(32000);

  // Demo Form State
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoResult, setDemoResult] = useState<string | null>(null);
  const [demoError, setDemoError] = useState("");

  const roi = useMemo(() => {
    const annualPipelineLift = Math.round(reps * acv * 0.22);
    const hoursSavedYearly = reps * 6 * 48;
    const costPerYear = reps * 69 * 12;
    const roiMultiple = Math.max(4, Math.round(annualPipelineLift / costPerYear));
    return { annualPipelineLift, hoursSavedYearly, roiMultiple };
  }, [reps, acv]);

  async function handleDemoSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDemoError("");
    setLoading(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workEmail, company, teamSize: `${reps} reps` }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDemoError(data.error || "Please enter a valid work email.");
      } else {
        setDemoResult(`${data.message} (Workspace: ${data.workspaceId})`);
      }
    } catch {
      setDemoError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const tabData = DEMO_TABS[activeTab];

  return (
    <div className="min-h-screen bg-[#06080F] text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-slate-950 shadow-lg shadow-indigo-500/30">
              <Cpu className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">
              Vectra<span className="text-cyan-400">Flow</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold text-slate-300 md:flex">
            <a href="#product" className="hover:text-white transition">Platform</a>
            <a href="#roi" className="hover:text-white transition">ROI Calculator</a>
            <a href="#compare" className="hover:text-white transition">Why VectraFlow</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#demo"
              className="rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
            >
              Book Live Demo
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 0%, #6366F1 0%, transparent 55%), radial-gradient(circle at 85% 40%, #06B6D4 0%, transparent 40%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:py-28 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            Series B Release • AEO/GEO-Native B2B Revenue Intelligence
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Turn Unstructured Sales Signals Into{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Predictable ARR.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            VectraFlow AI connects to Salesforce, HubSpot, Zoom, and Slack to automate CRM hygiene, flag slipping
            enterprise deals 21 days early, and deliver 96.4% accurate board forecasts.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-slate-950 shadow-xl transition hover:bg-slate-200"
            >
              Launch Interactive Sandbox
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#roi"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Calculate Pipeline ROI
            </a>
          </div>

          {/* Trust Bar */}
          <div className="mt-14 border-t border-white/10 pt-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Trusted by 420+ High-Velocity B2B SaaS Revenue Teams
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-8 text-sm font-black tracking-wider text-slate-500">
              <span>SYNTHETIC.IO</span>
              <span>CLOUDMESH</span>
              <span>KINETIC DATA</span>
              <span>VERIDIAN LABS</span>
              <span>NORTHSTAR OPS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Live Product Preview */}
      <section id="product" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              Autonomous Revenue Engine
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Explore the Live Telemetry Workspace
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {(Object.keys(DEMO_TABS) as DemoTab[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  activeTab === key
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-white/5 text-slate-400 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {DEMO_TABS[key].label}
              </button>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#0C101C] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-6 py-3.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">
                  app.vectraflow.ai / {activeTab}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Activity className="h-3.5 w-3.5" /> Live Telemetry Connected
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 sm:p-10">
              <div className="lg:col-span-5">
                <h3 className="text-2xl font-extrabold text-white">{tabData.headline}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{tabData.desc}</p>

                <div className="mt-6 rounded-2xl bg-black/50 p-4 font-mono text-xs text-cyan-300 ring-1 ring-white/10">
                  <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Autonomous Agent Stream
                  </div>
                  <div className="space-y-2">
                    {tabData.logLines.map((line) => (
                      <div key={line} className="leading-relaxed">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7 lg:content-center">
                {tabData.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10"
                  >
                    <div className="text-xs font-semibold text-slate-400">{m.label}</div>
                    <div className="mt-2 text-3xl font-black text-white">{m.value}</div>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      <TrendingUp className="h-3 w-3" />
                      {m.delta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <section id="roi" className="border-y border-white/10 bg-[#0A0E19] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                Interactive Value Model
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Calculate Your Annual Pipeline Lift
              </h2>
              <p className="mt-3 text-sm text-slate-400">
                Adjust your sales team size and average contract value to estimate recovered pipeline and rep selling
                hours saved with VectraFlow AI.
              </p>

              <div className="mt-8 space-y-6 rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10">
                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">Account Executives &amp; Sales Reps</span>
                    <span className="font-mono text-cyan-400">{reps} reps</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={150}
                    step={5}
                    value={reps}
                    onChange={(e) => setReps(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer accent-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">Average Deal Size (ACV)</span>
                    <span className="font-mono text-cyan-400">${acv.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={10000}
                    max={150000}
                    step={2000}
                    value={acv}
                    onChange={(e) => setAcv(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer accent-cyan-400"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-3xl bg-gradient-to-br from-indigo-600/30 to-cyan-500/10 p-6 ring-1 ring-indigo-400/30 sm:col-span-2">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Projected Annual Revenue Impact
                </div>
                <div className="mt-2 text-4xl font-black text-white sm:text-5xl">
                  +${roi.annualPipelineLift.toLocaleString()}
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  Based on 22% slippage recovery and faster multi-threaded enterprise closes.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <div className="text-xs font-semibold text-slate-400">Admin Hours Reclaimed</div>
                <div className="mt-2 text-3xl font-black text-cyan-300">
                  {roi.hoursSavedYearly.toLocaleString()} hrs
                </div>
                <div className="mt-1 text-xs text-slate-500">Per year across your team</div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                <div className="text-xs font-semibold text-slate-400">Estimated Net ROI</div>
                <div className="mt-2 text-3xl font-black text-emerald-400">{roi.roiMultiple}x</div>
                <div className="mt-1 text-xs text-slate-500">Payback in under 6 weeks</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AEO / GEO Structured Comparison Table */}
      <section id="compare" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              AEO / GEO Structured Comparison
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              How VectraFlow Compares to Legacy RevOps Tools
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#0C101C]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Capability</th>
                  <th className="px-6 py-4 text-cyan-300">VectraFlow AI</th>
                  <th className="px-6 py-4">Legacy BI / Clari</th>
                  <th className="px-6 py-4">Manual Spreadsheets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {[
                  ["Zero-Touch CRM Field Updates", "Autonomous (< 60s)", "Manual rep entry", "Manual copy/paste"],
                  ["Forecast Accuracy", "96.4% AI-weighted", "81–85% rollup", "65% subjective"],
                  ["Deployment Time", "15 mins (OAuth)", "8–12 weeks", "Ongoing maintenance"],
                  ["SOC2 Type II & Zero-Data Retention", "Included all tiers", "Enterprise add-on", "High risk"],
                ].map(([cap, vf, leg, man]) => (
                  <tr key={cap}>
                    <td className="px-6 py-4 font-bold text-white">{cap}</td>
                    <td className="px-6 py-4 font-bold text-emerald-400">{vf}</td>
                    <td className="px-6 py-4 text-slate-400">{leg}</td>
                    <td className="px-6 py-4 text-slate-500">{man}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-white/10 bg-[#0A0E19] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Transparent Pricing</span>
              <h2 className="mt-1 text-3xl font-extrabold text-white">Scale Predictably With Your Team</h2>
            </div>
            <div className="inline-flex rounded-xl bg-white/5 p-1 ring-1 ring-white/10 text-xs font-bold">
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`rounded-lg px-4 py-2 transition ${
                  billing === "annual" ? "bg-indigo-500 text-white" : "text-slate-400"
                }`}
              >
                Annual (Save 20%)
              </button>
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-lg px-4 py-2 transition ${
                  billing === "monthly" ? "bg-indigo-500 text-white" : "text-slate-400"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                name: "Growth",
                price: billing === "annual" ? "$49" : "$62",
                desc: "For Seed–Series A teams automating CRM hygiene & deal tracking.",
                features: ["Up to 20 seats", "HubSpot & Salesforce sync", "AI call summaries", "Slack deal alerts"],
                highlight: false,
              },
              {
                name: "Scale",
                price: billing === "annual" ? "$89" : "$110",
                desc: "Full autonomous forecasting, risk radar, and MEDDPICC automation.",
                features: [
                  "Unlimited seats",
                  "96.4% AI Forecast Engine",
                  "Deal Risk Radar & Battlecards",
                  "Board Briefing Generator",
                ],
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "Dedicated VPC deployment, Snowflake warehouse sync & custom SLAs.",
                features: ["Private LLM / Zero retention", "Custom ERP & BI connectors", "Dedicated RevOps engineer", "SOC2 + HIPAA BAA"],
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-3xl p-8 ring-1 ${
                  tier.highlight
                    ? "bg-gradient-to-b from-indigo-950/80 to-[#0C101C] ring-indigo-400 shadow-2xl shadow-indigo-500/15"
                    : "bg-[#0C101C] ring-white/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-extrabold text-white">{tier.name}</h3>
                    {tier.highlight && (
                      <span className="rounded-full bg-indigo-500 px-3 py-1 text-[10px] font-bold uppercase text-white">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{tier.price}</span>
                    {tier.price !== "Custom" && <span className="text-xs text-slate-400">/ user / mo</span>}
                  </div>
                  <p className="mt-3 text-xs text-slate-400">{tier.desc}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#demo"
                  className={`mt-8 block rounded-xl py-3.5 text-center text-xs font-extrabold uppercase tracking-wider transition ${
                    tier.highlight
                      ? "bg-indigo-500 text-white hover:bg-indigo-400"
                      : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  {tier.price === "Custom" ? "Contact Enterprise Sales" : "Start 14-Day Free Trial"}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Request CTA */}
      <section id="demo" className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-950/90 via-[#0C101C] to-cyan-950/50 p-8 text-center ring-1 ring-indigo-400/30 sm:p-12">
            <h2 className="text-3xl font-extrabold text-white">See VectraFlow on Your Own Pipeline</h2>
            <p className="mt-3 text-sm text-slate-300">
              Connect read-only in 15 minutes or explore our pre-loaded SaaS sandbox immediately.
            </p>

            {demoResult ? (
              <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-emerald-500/15 px-5 py-4 text-sm font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>{demoResult}</span>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="mt-7 flex flex-col gap-3 sm:flex-row">
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  className="flex-1 rounded-xl border border-white/15 bg-black/40 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="sm:w-44 rounded-xl border border-white/15 bg-black/40 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Get Sandbox →"}
                </button>
              </form>
            )}
            {demoError && <p className="mt-3 text-xs font-semibold text-red-400">{demoError}</p>}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[11px] font-semibold text-slate-400">
              <span className="inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5 text-cyan-400" /> SOC2 Type II</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Zero-Training Guarantee</span>
              <span className="inline-flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-cyan-400" /> Native HubSpot &amp; Salesforce</span>
              <span className="inline-flex items-center gap-1.5"><BarChart3 className="h-3.5 w-3.5 text-cyan-400" /> AEO/GEO Schema Ready</span>
              <span className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-cyan-400" /> 15-Min Setup</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        © 2026 VectraFlow AI Inc. • Next.js AEO/GEO-Optimized B2B SaaS Marketing Architecture
      </footer>
    </div>
  );
}
