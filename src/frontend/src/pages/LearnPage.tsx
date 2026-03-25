import { BookOpen, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useGetTips } from "../hooks/useQueries";

interface Article {
  id: string;
  title: string;
  emoji: string;
  category: string;
  readTime: string;
  content: string[];
}

const ARTICLES: Article[] = [
  {
    id: "money-basics",
    title: "How Money Actually Works",
    emoji: "💵",
    category: "Fundamentals",
    readTime: "3 min",
    content: [
      "Money is simply a medium of exchange — a tool we use to trade value. Before money, people used barter (trading goods directly).",
      "Three Functions of Money: Store of Value (saves purchasing power for later), Medium of Exchange (accepted for goods/services), Unit of Account (measures economic value).",
      "How Banks Create Money: When you deposit ₹100, the bank can lend out ₹90 (keeping 10% reserve). That ₹90 gets deposited elsewhere and ₹81 gets lent out again. This 'fractional reserve banking' multiplies money in the economy.",
      "Inflation means money loses value over time. ₹100 in 2010 buys what ₹181 buys today. This is why keeping cash under the mattress loses you money — you MUST invest to maintain purchasing power!",
      "Key Lesson: Money is a tool. Learn to use it — don't let it use you.",
    ],
  },
  {
    id: "compound-interest",
    title: "The Magic of Compound Interest",
    emoji: "✨",
    category: "Investing",
    readTime: "4 min",
    content: [
      "Albert Einstein reportedly called compound interest 'the eighth wonder of the world.' Here's why.",
      "Simple vs. Compound Interest: Simple: ₹10,000 at 10% = ₹1,000/year forever. Compound: ₹10,000 at 10% = ₹1,000 year 1, ₹1,100 year 2, ₹1,210 year 3...",
      "The Rule of 72: Divide 72 by your interest rate to find how long it takes to double your money. At 8% returns: 72 ÷ 8 = 9 years to double!",
      "The Power of Time: Invest ₹5,000/month from age 25 → ₹5.5 crore by age 60. Invest ₹5,000/month from age 35 → ₹1.9 crore by age 60. Starting 10 years earlier = 3x more money!",
      "Key Lesson: Start investing as early as possible. Time is literally your greatest financial asset.",
    ],
  },
  {
    id: "financial-freedom",
    title: "Understanding Financial Freedom",
    emoji: "🏆",
    category: "Goals",
    readTime: "5 min",
    content: [
      "Financial freedom means your investments generate enough passive income to cover your living expenses — you no longer NEED to work.",
      "The FIRE Formula (Financial Independence, Retire Early): You need 25x your annual expenses invested. If you spend ₹6 lakh/year, you need ₹1.5 crore invested.",
      "The 4% Rule: You can safely withdraw 4% of your portfolio per year without running out of money (historically). ₹1.5 crore × 4% = ₹6 lakh/year.",
      "4 Stages: 1) Financial security (emergency fund + no debt) 2) Financial stability (6 months expenses saved) 3) Financial independence (investments cover basic needs) 4) Financial freedom (investments fund your desired lifestyle)",
      "Key Lesson: Financial freedom is achievable for anyone who starts early, spends less than they earn, and invests the difference consistently.",
    ],
  },
  {
    id: "credit-debt",
    title: "Credit, Debt & CIBIL Score",
    emoji: "📊",
    category: "Credit",
    readTime: "4 min",
    content: [
      "Your CIBIL score (300–900) is a number banks use to decide whether to lend you money and at what interest rate. Score 750+ = excellent.",
      "How to Build Great Credit: Pay ALL bills on time (most important factor — 35% of score). Keep credit card usage below 30% of limit. Don't close old credit cards. Avoid applying for multiple loans simultaneously.",
      "Good Debt vs. Bad Debt: Good debt: home loan (asset appreciates), education loan (increases earning power). Bad debt: credit card balance (40% interest!), payday loans (predatory rates).",
      "The True Cost of Credit Card Debt: ₹50,000 at 40% annual interest, paying minimum only = takes 11+ years to pay off and costs ₹2.5 lakh in interest!",
      "Key Lesson: Use credit wisely. It's a tool, not free money. Always pay your full credit card balance monthly.",
    ],
  },
  {
    id: "tax-basics",
    title: "Tax Saving 101",
    emoji: "🧾",
    category: "Taxes",
    readTime: "4 min",
    content: [
      "India has two income tax regimes: Old (with deductions) and New (lower rates, fewer deductions). Choose wisely based on your situation.",
      "Section 80C Deductions (up to ₹1.5 lakh): PPF contributions, ELSS mutual funds (tax-saving funds), Life insurance premium, Home loan principal repayment, Children's tuition fees.",
      "Other Key Deductions: 80D: Health insurance premium (up to ₹25,000). 80CCD(1B): NPS contribution (extra ₹50,000). HRA: Rent paid if you get House Rent Allowance.",
      "LTCG and STCG: Long-term capital gains (holding >1 year): 10% on equity gains over ₹1 lakh/year. Short-term: 15% on equity gains.",
      "Key Lesson: Legally reducing your tax bill is smart financial planning. Every rupee saved in taxes is a rupee earned.",
    ],
  },
  {
    id: "mindset",
    title: "Rich Mindset vs. Poor Mindset",
    emoji: "🧠",
    category: "Mindset",
    readTime: "3 min",
    content: [
      "The biggest barrier to wealth is often not money — it's thinking about money.",
      "Rich Mindset: Money is a tool. I can create wealth. Assets work for me. Delay gratification. Learn from failures.",
      "Poor Mindset: Money is the root of all evil. Rich people are lucky. I'll save what's left. I need it now. Avoid financial education.",
      "7 Habits of Wealthy People: 1) Live below your means 2) Invest before spending 3) Never stop learning 4) Build multiple income streams 5) Value time over money 6) Network intentionally 7) Take calculated risks.",
      "Key Lesson: Change your money story. Your financial future is determined by your daily habits and beliefs, not your current income.",
    ],
  },
];

export default function LearnPage() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const { data: tips } = useGetTips();

  if (selectedArticle) {
    return (
      <div className="flex flex-col bg-background min-h-full">
        <div className="gradient-brand px-4 pt-12 pb-6">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="text-white/80 text-sm mb-3 flex items-center gap-1"
            data-ocid="learn.button"
          >
            ← Back
          </button>
          <div className="text-4xl mb-2">{selectedArticle.emoji}</div>
          <h1 className="font-display text-2xl font-bold text-white">
            {selectedArticle.title}
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-white/70 text-sm">
              {selectedArticle.category}
            </span>
            <span className="text-white/50">·</span>
            <span className="text-white/70 text-sm">
              {selectedArticle.readTime} read
            </span>
          </div>
        </div>
        <div className="px-4 py-6 space-y-4">
          {selectedArticle.content.map((paragraph) => (
            <motion.div
              key={paragraph.slice(0, 40)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-sm leading-relaxed ${
                paragraph.startsWith("Key Lesson")
                  ? "bg-primary/10 text-primary font-medium rounded-xl p-4 border border-primary/20"
                  : "text-foreground"
              }`}
            >
              {paragraph}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  const allTips = [
    ...(tips?.saving || []),
    ...(tips?.budgeting || []),
    "Small consistent actions compound into massive results over time",
    "Financial education is the best investment you'll ever make",
  ];

  return (
    <div className="flex flex-col bg-background min-h-full">
      {/* Header */}
      <div className="gradient-brand px-4 pt-12 pb-8">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-white" />
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Financial Education
            </h1>
            <p className="text-white/70 text-sm">Learn how money works</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* Featured quote */}
        <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20">
          <p className="text-primary text-sm italic">
            "
            {allTips[0] ||
              "An investment in knowledge pays the best interest. — Benjamin Franklin"}
            "
          </p>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 gap-3">
          {ARTICLES.map((article, index) => (
            <motion.button
              key={article.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setSelectedArticle(article)}
              className="bg-card rounded-2xl p-4 shadow-card text-left card-hover w-full"
              data-ocid={`learn.item.${index + 1}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl flex-shrink-0">
                  {article.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground text-sm leading-snug">
                    {article.title}
                  </h3>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* All tips from backend */}
        {tips &&
          [...tips.saving, ...tips.budgeting, ...tips.investing].length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">📌 Quick Tips</h3>
              {[...tips.saving, ...tips.budgeting, ...tips.investing].map(
                (tip) => (
                  <div
                    key={tip}
                    className="bg-card rounded-xl p-3 shadow-card flex gap-2"
                  >
                    <span className="text-primary">💡</span>
                    <p className="text-sm text-foreground">{tip}</p>
                  </div>
                ),
              )}
            </div>
          )}
      </div>
    </div>
  );
}
