import {
  Briefcase,
  ChevronRight,
  GraduationCap,
  TrendingUp,
  Wifi,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useGetTips } from "../hooks/useQueries";

interface EarnCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  ideas: string[];
}

const EARN_CATEGORIES: EarnCategory[] = [
  {
    id: "online",
    label: "Online Methods",
    icon: <Wifi className="w-5 h-5" />,
    color: "text-blue-600",
    bg: "bg-blue-50",
    ideas: [
      "Freelancing on Fiverr & Upwork",
      "YouTube channel monetization",
      "Blogging & affiliate marketing",
      "Online tutoring or coaching",
      "Selling digital products/courses",
      "Social media content creation",
      "Virtual assistance & data entry",
    ],
  },
  {
    id: "offline",
    label: "Offline Methods",
    icon: <Briefcase className="w-5 h-5" />,
    color: "text-orange-600",
    bg: "bg-orange-50",
    ideas: [
      "Local tutoring or coaching",
      "Delivery & rideshare driving",
      "Handmade crafts & food sales",
      "Event staffing & hosting",
      "Cleaning & gardening services",
      "Local shop or retail business",
      "Photography & videography",
    ],
  },
  {
    id: "student",
    label: "Student-Friendly",
    icon: <GraduationCap className="w-5 h-5" />,
    color: "text-purple-600",
    bg: "bg-purple-50",
    ideas: [
      "Peer tutoring in your strong subjects",
      "Campus ambassador programs",
      "Part-time internships",
      "Selling notes & study guides",
      "Freelancing during semester breaks",
      "Student scholarship programs",
      "College event organizing",
    ],
  },
  {
    id: "zero",
    label: "Zero Investment",
    icon: <Zap className="w-5 h-5" />,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    ideas: [
      "Use your phone for content creation",
      "Sell skills: writing, design, coding",
      "Referral programs (₹500–₹5,000/referral)",
      "Participate in paid online surveys",
      "Teach what you know via webinars",
      "Resell items from local markets online",
      "Offer consulting in your expertise",
    ],
  },
];

export default function EarnPage() {
  const [expandedId, setExpandedId] = useState<string | null>("online");
  const { data: tips } = useGetTips();

  const allEarningTips = [
    ...(tips?.earning || []),
    "The best side hustle is one you'll actually do consistently",
    "Focus on one income stream first before diversifying",
    "Your time is worth money — price yourself accordingly",
  ];

  return (
    <div className="flex flex-col bg-background min-h-full">
      {/* Header */}
      <div className="gradient-brand px-4 pt-12 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-white" />
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Money Earning Guide
            </h1>
            <p className="text-white/70 text-sm">
              Discover ways to grow your income
            </p>
          </div>
        </div>
        <div className="bg-white/20 rounded-2xl p-3">
          <p className="text-white text-sm font-medium">💡 Pro Tip</p>
          <p className="text-white/90 text-sm mt-1">
            {allEarningTips[0] ||
              "Start with skills you already have — that's your fastest path to income."}
          </p>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* Categories */}
        {EARN_CATEGORIES.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-2xl shadow-card overflow-hidden"
          >
            <button
              type="button"
              onClick={() =>
                setExpandedId(expandedId === cat.id ? null : cat.id)
              }
              className="w-full flex items-center gap-4 p-4"
              data-ocid="earn.button"
            >
              <div
                className={`w-11 h-11 rounded-xl ${cat.bg} flex items-center justify-center ${cat.color}`}
              >
                {cat.icon}
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">{cat.label}</p>
                <p className="text-muted-foreground text-sm">
                  {cat.ideas.length} ideas
                </p>
              </div>
              <motion.div
                animate={{ rotate: expandedId === cat.id ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.div>
            </button>

            {expandedId === cat.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-border"
              >
                <div className="p-4 space-y-2">
                  {cat.ideas.map((idea, i) => (
                    <div
                      key={idea}
                      className="flex items-start gap-3 py-2"
                      data-ocid={`earn.item.${i + 1}`}
                    >
                      <div
                        className={`w-6 h-6 rounded-lg ${cat.bg} flex items-center justify-center flex-shrink-0`}
                      >
                        <span className={`text-xs font-bold ${cat.color}`}>
                          {i + 1}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">{idea}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}

        {/* Tips from backend */}
        {tips && tips.earning.length > 0 && (
          <div className="bg-primary/5 rounded-2xl p-4 border border-primary/20">
            <h3 className="font-semibold text-primary mb-3">
              🎯 Expert Earning Tips
            </h3>
            <div className="space-y-2">
              {tips.earning.map((tip) => (
                <div key={tip} className="flex gap-2">
                  <span className="text-primary text-sm">●</span>
                  <p className="text-sm text-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
