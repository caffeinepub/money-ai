import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Investment {
  id: string;
  name: string;
  category: string;
  riskLevel: "low" | "medium" | "high";
  returns: string;
  minAmount: string;
  description: string;
  pros: string[];
  cons: string[];
  howToStart: string;
}

const INVESTMENTS: Investment[] = [
  {
    id: "ppf",
    name: "PPF (Public Provident Fund)",
    category: "Government Savings",
    riskLevel: "low",
    returns: "7.1% p.a.",
    minAmount: "₹500/year",
    description:
      "A government-backed long-term savings scheme offering guaranteed, tax-free returns. Perfect for your first investment.",
    pros: [
      "100% safe — government guaranteed",
      "Tax-free returns (EEE status)",
      "Lock-in builds savings discipline",
    ],
    cons: ["15-year lock-in period", "Cannot withdraw before 5 years"],
    howToStart:
      "Open a PPF account at any post office or major bank. Minimum ₹500/year, maximum ₹1.5 lakh/year.",
  },
  {
    id: "sip",
    name: "Mutual Fund SIP",
    category: "Market Investment",
    riskLevel: "medium",
    returns: "10–15% p.a. (historical)",
    minAmount: "₹500/month",
    description:
      "Invest a small fixed amount monthly in a diversified portfolio of stocks. Ideal for long-term wealth creation.",
    pros: [
      "Start with just ₹500/month",
      "Professional fund management",
      "Rupee cost averaging reduces risk",
      "Easy to start via Groww or Zerodha",
    ],
    cons: ["Returns not guaranteed", "Short-term volatility possible"],
    howToStart:
      "Download Groww, Zerodha Coin, or Paytm Money app. Complete KYC, choose an index fund like Nifty 50, start SIP.",
  },
  {
    id: "fd",
    name: "Fixed Deposit (FD)",
    category: "Bank Investment",
    riskLevel: "low",
    returns: "6–8% p.a.",
    minAmount: "₹1,000",
    description:
      "Deposit money in a bank for a fixed period and earn guaranteed interest. Safe and predictable.",
    pros: [
      "Guaranteed returns",
      "DICGC insured up to ₹5 lakh",
      "Flexible tenure (7 days to 10 years)",
    ],
    cons: [
      "Penalty for premature withdrawal",
      "Returns may not beat inflation",
    ],
    howToStart:
      "Visit any bank or use their mobile app. Choose tenure, enter amount, confirm. That's it!",
  },
  {
    id: "stocks",
    name: "Direct Stocks",
    category: "Equity Market",
    riskLevel: "high",
    returns: "Variable (potentially 15–25%+)",
    minAmount: "₹500",
    description:
      "Buy shares of individual companies directly. High potential returns but requires research and risk tolerance.",
    pros: [
      "Highest potential returns",
      "Dividend income possible",
      "Full control over your portfolio",
    ],
    cons: [
      "High risk — can lose principal",
      "Requires research and knowledge",
      "Emotional decision-making is dangerous",
    ],
    howToStart:
      "Open a Demat account on Zerodha or Upstox. Study a company's financials for 2–3 months before investing.",
  },
  {
    id: "gold",
    name: "Digital Gold / Gold ETF",
    category: "Commodity",
    riskLevel: "medium",
    returns: "8–10% p.a. (historical)",
    minAmount: "₹1",
    description:
      "Buy gold digitally without storage hassles. Acts as a hedge against inflation and currency devaluation.",
    pros: [
      "Inflation hedge",
      "Start with just ₹1",
      "No storage or purity concerns",
    ],
    cons: ["No guaranteed returns", "Price volatile in short term"],
    howToStart:
      "Buy digital gold on Paytm, Google Pay, or PhonePe. For Gold ETFs, use your Demat account.",
  },
  {
    id: "realestate",
    name: "Real Estate / REITs",
    category: "Property",
    riskLevel: "medium",
    returns: "8–12% p.a.",
    minAmount: "₹500 (REITs)",
    description:
      "Invest in real estate through REITs (Real Estate Investment Trusts) without buying physical property.",
    pros: [
      "Regular rental income via dividends",
      "Property exposure without large capital",
      "Traded on stock exchange — liquid",
    ],
    cons: [
      "Regulated market — limited options in India",
      "Interest rate sensitive",
    ],
    howToStart:
      "Buy REITs like Embassy REIT or Mindspace REIT through your Demat account just like stocks.",
  },
];

const riskConfig = {
  low: {
    label: "Low Risk",
    icon: <Shield className="w-3.5 h-3.5" />,
    className: "bg-green-100 text-green-700",
  },
  medium: {
    label: "Medium Risk",
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
    className: "bg-yellow-100 text-yellow-700",
  },
  high: {
    label: "High Risk",
    icon: <Zap className="w-3.5 h-3.5" />,
    className: "bg-red-100 text-red-700",
  },
};

export default function InvestPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="flex flex-col bg-background min-h-full">
      {/* Header */}
      <div className="gradient-brand px-4 pt-12 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-white" />
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Investment Guide
            </h1>
            <p className="text-white/70 text-sm">
              Grow your wealth with smart choices
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {["low", "medium", "high"].map((risk) => (
            <div
              key={risk}
              className="flex-1 bg-white/20 rounded-xl p-2 text-center"
            >
              <p className="text-white text-xs capitalize">{risk}</p>
              <p className="text-white/70 text-xs">Risk</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        <p className="text-sm text-muted-foreground">
          Tap any investment to learn more. Always start with low-risk options.
        </p>

        {INVESTMENTS.map((inv, index) => (
          <motion.div
            key={inv.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
            data-ocid={`invest.item.${index + 1}`}
          >
            <button
              type="button"
              className="w-full p-4 text-left"
              onClick={() =>
                setExpandedId(expandedId === inv.id ? null : inv.id)
              }
              data-ocid="invest.button"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${riskConfig[inv.riskLevel].className}`}
                    >
                      {riskConfig[inv.riskLevel].icon}
                      {riskConfig[inv.riskLevel].label}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {inv.category}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-foreground">{inv.name}</h3>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-primary font-bold text-sm">
                      {inv.returns}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      From {inv.minAmount}
                    </span>
                  </div>
                </div>
                {expandedId === inv.id ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </div>
            </button>

            {expandedId === inv.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="border-t border-border px-4 pb-4"
              >
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  {inv.description}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="bg-green-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-green-700 mb-2">
                      ✅ Pros
                    </p>
                    {inv.pros.map((p) => (
                      <p key={p} className="text-xs text-green-800 mb-1">
                        • {p}
                      </p>
                    ))}
                  </div>
                  <div className="bg-red-50 rounded-xl p-3">
                    <p className="text-xs font-semibold text-red-700 mb-2">
                      ⚠️ Cons
                    </p>
                    {inv.cons.map((c) => (
                      <p key={c} className="text-xs text-red-800 mb-1">
                        • {c}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-3 bg-primary/5 rounded-xl p-3 border border-primary/20">
                  <p className="text-xs font-semibold text-primary mb-1">
                    🚀 How to Start
                  </p>
                  <p className="text-xs text-foreground">{inv.howToStart}</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="text-amber-800 text-sm font-semibold">⚠️ Disclaimer</p>
          <p className="text-amber-700 text-xs mt-1">
            This is educational content only, not financial advice. Always do
            your own research and consult a SEBI-registered financial advisor
            before investing.
          </p>
        </div>
      </div>
    </div>
  );
}
