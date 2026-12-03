"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  MessageSquareText,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

export default function ProofLedgerStrip() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yOdd = useTransform(scrollYProgress, [0, 1], [18, -22]);
  const yEven = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      ref={sectionRef}
      id="proof-ledger"
      aria-label="Evidence-backed transparency"
      className="relative z-10 w-full overflow-hidden"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-6 pt-20 pb-10 text-center"
      >
        <span className="text-xs font-bold tracking-widest uppercase text-[#0D7A6B]">
          EVIDENCE-BACKED TRANSPARENCY
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mt-2">
          Real Receipts. Real Verdicts.
        </h2>
        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto mt-3">
          Every report on TrustMe is backed by verifiable proof — protecting
          consumers from scams while giving honest businesses a fair voice.
        </p>
      </motion.div>

      {/* Asymmetric Staggered Parallax Card Strip */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {/* Column 1 (Medium Card - h-[340px]): Verified Safe Scorecard */}
          <motion.div style={{ y: yOdd }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-[340px] bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/40 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-[11px] font-semibold text-[#0D7A6B]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Safe
                  </span>
                  <span className="rounded-full bg-[#0D7A6B] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                    Grade A+
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-slate-500">
                    Colombo 04 • Tech &amp; Repairs
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    LankaTech Hardware
                  </h3>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Trust Score
                  </span>
                  <span className="text-3xl font-extrabold text-[#0D7A6B] tabular-nums">
                    96
                    <span className="text-sm font-semibold text-slate-400">
                      /100
                    </span>
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full w-[96%] rounded-full bg-[#0D7A6B]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <p className="text-lg font-bold text-slate-900 tabular-nums">
                    142
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Verified Purchases
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0D7A6B] tabular-nums">
                    0
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Unresolved Disputes
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Column 2 (Tall Card - h-[430px]): Evidence Attachment Preview */}
          <motion.div style={{ y: yEven }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
              className="h-[430px] rounded-2xl bg-gradient-to-b from-[#081F1C] via-[#0B2A25] to-[#061714] border border-emerald-800/40 shadow-lg shadow-slate-900/20 p-6 flex flex-col justify-between text-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.28)]">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    RECEIPT VERIFIED
                  </span>
                  <span className="text-[11px] text-emerald-200/70 tabular-nums">
                    Case #TM-8419
                  </span>
                </div>

                {/* Redacted Bank Transfer Slip Mockup */}
                <div className="mt-5 rounded-xl bg-white/[0.06] border border-white/10 p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between text-[11px] text-emerald-200/70">
                    <span>Bank Transfer Slip</span>
                    <span className="tabular-nums">14 Nov • 14:22 LKT</span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="text-xs text-slate-300">Amount Paid</span>
                    <span className="text-xl font-extrabold text-white tabular-nums">
                      Rs. 45,000
                    </span>
                  </div>

                  <div className="mt-3 space-y-2 border-t border-white/10 pt-3 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Beneficiary</span>
                      <span className="inline-block h-2.5 w-24 rounded bg-white/20" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Account Ref</span>
                      <span className="font-mono text-emerald-300/90 tabular-nums">
                        **** •••• 7842
                      </span>
                    </div>
                  </div>
                </div>

                {/* Redacted WhatsApp Chat Proof */}
                <div className="mt-3.5 rounded-xl bg-emerald-950/70 border border-emerald-500/20 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300/80">
                    <MessageSquareText className="w-3 h-3" />
                    WhatsApp Proof Attached
                  </div>
                  <p className="mt-1.5 text-xs text-slate-200 leading-relaxed">
                    &ldquo;Advance sent via CEFT. Please confirm dispatch
                    tracking...&rdquo;
                  </p>
                  <p className="mt-1 text-[10px] text-rose-300/90 font-medium">
                    Seller went silent • Blocked after 48h
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-200/75">
                <span>EXIF &amp; Hash Checked</span>
                <span className="font-semibold text-emerald-300">
                  Audit Passed
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Column 3 (Tall Card - h-[410px]): High-Risk Scam Alert Card */}
          <motion.div style={{ y: yOdd }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
              className="h-[410px] bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/40 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Crimson Warning Header */}
                <div className="bg-rose-600 px-5 py-3.5 text-white flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase tabular-nums">
                    <ShieldAlert className="w-4 h-4" />
                    HIGH RISK • 19 REPORTS
                  </span>
                  <AlertTriangle className="w-4 h-4 text-rose-200" />
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    Flagged Instagram Store
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    @luxewear_lk_fake
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Active across Colombo &amp; Kandy COD deliveries
                  </p>

                  <div className="mt-5 rounded-xl bg-rose-50/80 border border-rose-200/80 p-4">
                    <span className="text-[11px] font-medium text-rose-700">
                      Total Reported Loss
                    </span>
                    <p className="text-2xl font-extrabold text-rose-700 mt-0.5 tabular-nums">
                      Rs. 210,000+
                    </p>
                    <p className="text-[11px] text-rose-600/90 mt-1 tabular-nums">
                      19 verified buyer complaints in 30 days
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-rose-100 text-rose-800 px-3 py-1 text-[11px] font-semibold">
                      Non-Delivery
                    </span>
                    <span className="rounded-full bg-rose-100 text-rose-800 px-3 py-1 text-[11px] font-semibold">
                      Blocked Buyers
                    </span>
                    <span className="rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-[11px] font-medium">
                      Unverified Bank Alias
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-rose-600">
                <span>Public Warning Active</span>
                <span className="tabular-nums">Updated 2h ago</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Column 4 (Medium Card - h-[330px]): Fair Right-to-Reply Card */}
          <motion.div style={{ y: yEven }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
              className="h-[330px] bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/40 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-[#0D7A6B]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Dispute Resolved
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    Right-to-Reply
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-4">
                  Ceylon Visa Consultancy
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Agency responded publicly within 24 hours, acknowledged the
                  processing delay, and issued a full refund receipt.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Status Transition
                </p>
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <span className="rounded-full bg-amber-100 text-amber-800 px-2.5 py-0.5 text-[11px] font-semibold line-through decoration-amber-600/60">
                    Under Review
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="rounded-full bg-[#0D7A6B] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                    Resolved &amp; Refunded
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Refund Verified</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  Rs. 85,000
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
