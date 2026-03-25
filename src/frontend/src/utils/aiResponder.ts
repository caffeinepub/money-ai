type AICategory =
  | "earn"
  | "save"
  | "invest"
  | "budget"
  | "student"
  | "beginner"
  | "zero_investment"
  | "business"
  | "stocks"
  | "crypto"
  | "debt"
  | "emergency"
  | "freelance"
  | "online"
  | "general";

const responses: Record<AICategory, string[]> = {
  earn: [
    `**Here are proven ways to earn more money:**

💼 **Online Methods**
• Freelancing on Fiverr, Upwork, or Toptal (writing, design, coding)
• YouTube channel or blog monetization
• Selling digital products (eBooks, templates, courses)
• Virtual assistant or customer support roles
• Affiliate marketing with Amazon Associates or ShareASale

🏪 **Offline Methods**
• Tutoring or teaching a skill locally
• Delivery or rideshare services (Uber, DoorDash)
• Selling handmade crafts or food items
• Local event staffing or gig work

💡 **Start today:** Pick ONE method that matches your current skills and dedicate 2 hours/day to it. Consistency beats perfection every time.`,
    `**Boost Your Income — Actionable Steps:**

🚀 **Quick-Start Earning Ideas**
• Sell unused items on eBay, Facebook Marketplace, or Craigslist
• Offer lawn care, cleaning, or pet-sitting in your neighborhood
• Take paid surveys on Swagbucks or Survey Junkie (extra $50–$200/month)
• Rent a room on Airbnb if you have extra space

📈 **Medium-term (1–3 months)**
• Learn a high-demand skill: copywriting, SEO, video editing, or coding
• Build a small service business around that skill
• Goal: ₹10,000–₹50,000/month extra income within 90 days

**Remember:** Every expert was once a beginner. Start messy, improve as you go!`,
  ],
  save: [
    `**Smart Money Saving Strategies:**

🎯 **The 50/30/20 Rule**
• 50% → Needs (rent, food, bills)
• 30% → Wants (entertainment, dining out)
• 20% → Savings & investments

🛒 **Cut Unnecessary Expenses**
• Cancel subscriptions you don't actively use
• Cook at home 5 days/week instead of eating out
• Use cashback apps like Rakuten or Honey for shopping
• Compare prices before any purchase over ₹500

🏦 **Automate Your Savings**
• Set up auto-transfer to savings on payday
• "Pay yourself first" — save before spending
• Use a high-yield savings account (4–5% interest vs 0.1%)

💡 **Pro Tip:** The best time to save was yesterday. The second best time is RIGHT NOW. Start with even ₹100/day — it adds up!`,
  ],
  invest: [
    `**Beginner's Investment Guide:**

📊 **Investment Options by Risk Level**

🟢 **Low Risk (Start Here)**
• Fixed Deposits (FD) — Guaranteed 6–7% returns
• Public Provident Fund (PPF) — Tax-free 7.1% returns
• Government bonds — Safe, backed by government

🟡 **Medium Risk**
• Mutual Funds (SIP) — Start with ₹500/month
• Index Funds — Low fees, market returns (12–15% avg)
• Gold ETFs — Hedge against inflation

🔴 **Higher Risk, Higher Reward**
• Direct stocks — Research needed, high potential
• REITs — Real estate without buying property

⚠️ **Golden Rules:**
1. Never invest money you can't afford to lose
2. Diversify — don't put all eggs in one basket
3. Start early — time is your biggest asset
4. Invest regularly regardless of market conditions`,
  ],
  budget: [
    `**Master Your Budget in 5 Steps:**

📋 **Step 1: Track Everything**
Write down every rupee you earn and spend for 30 days. Most people are shocked by what they discover!

📊 **Step 2: Categorize**
• Fixed expenses (rent, EMI, subscriptions)
• Variable necessities (groceries, utilities)
• Discretionary spending (entertainment, dining)

✂️ **Step 3: Find the Leaks**
Identify 3 areas where you overspend. Even cutting ₹200/day = ₹6,000/month saved!

🎯 **Step 4: Set Spending Limits**
Allocate specific amounts to each category. Use the envelope method or budgeting apps.

📱 **Step 5: Review Weekly**
Spend 10 minutes every Sunday reviewing your budget. Adjust as needed.

💡 **Use the Budget tab above to track your income and expenses — I'll help you analyze your spending!**`,
  ],
  student: [
    `**Money Guide for Students — Start Your Financial Journey:**

📚 **Earn While Studying**
• Online tutoring on Chegg, Tutor.com, or local platforms
• Content creation (YouTube, Instagram, TikTok)
• Freelance writing or graphic design on Fiverr
• Internships — experience + income!
• Campus ambassador programs

💰 **Student Money Hacks**
• Apply for every scholarship available (free money!)
• Student discounts: save 10–50% on software, food, travel
• Cook your own meals — saves ₹3,000–₹8,000/month
• Use your college library instead of buying books

🚀 **Build Wealth Starting Now**
• Even ₹500/month in SIP from age 20 = ₹5+ crore by age 60
• Learn one marketable skill per semester
• Network with professors and alumni — connections = opportunities

**You have your greatest asset right now: TIME. Use it wisely!**`,
  ],
  beginner: [
    `**Welcome! Your Financial Journey Starts Here:**

🌱 **The 3 Foundations of Personal Finance**

**1. Build an Emergency Fund First**
Save 3–6 months of expenses before anything else. This is your financial safety net. Keep it in a high-yield savings account.

**2. Get Out of High-Interest Debt**
Credit card debt at 40% interest? Pay it off BEFORE investing. No investment reliably beats 40% guaranteed return.

**3. Then Invest for the Future**
Once you have an emergency fund and are debt-free, start investing. Begin with index funds or mutual fund SIPs.

📅 **Your 90-Day Action Plan**
• Week 1–2: Track all spending, find where money goes
• Week 3–4: Create your first budget
• Month 2: Build ₹10,000 emergency fund
• Month 3: Open a mutual fund SIP account

**One step at a time. You've got this! 💪**`,
  ],
  zero_investment: [
    `**Earn Money with ZERO Investment:**

🆓 **100% Free Ways to Earn**

✍️ **Skill-Based (Zero Cost)**
• Freelance writing — get paid ₹500–₹5,000 per article
• Social media management for local businesses
• Data entry and virtual assistance
• Translation services if you speak multiple languages
• Voice-over work using your phone's mic

📱 **Use What You Already Have**
• Smartphone → Create content, take gig jobs
• Internet connection → Freelance globally
• Your knowledge → Online tutoring or consulting
• Network → Referral programs pay ₹500–₹5,000 per referral

🎯 **Best Zero-Investment Platforms**
• Fiverr — Create a gig in 10 minutes, earn in 30 days
• LinkedIn — Build profile, get consulting inquiries
• Instagram — Grow audience, monetize with brand deals

💡 **Start TODAY:** List 3 things you're good at. Someone will pay for that skill!`,
  ],
  business: [
    `**Starting a Business — Practical Roadmap:**

🏗️ **Phase 1: Validate (Before Spending Money)**
• Identify a problem people will pay to solve
• Talk to 10 potential customers before building anything
• Validate with a minimal version first

💼 **Low-Cost Business Ideas**
• Service business (cleaning, tutoring, consulting) — start immediately
• Digital products (courses, templates) — create once, sell forever
• Dropshipping — sell without holding inventory
• Agency model — sell skills, hire others as you grow

📊 **Business Financial Basics**
• Separate business and personal accounts from day 1
• Track every business expense (tax deductions!)
• Reinvest first profits into growth
• Keep 3 months of business expenses as reserve

⚠️ **Most Common Mistake:** Spending on logos and websites before getting a single customer. SELL first, then build.`,
  ],
  stocks: [
    `**Stock Market Guide for Beginners:**

📈 **What Are Stocks?**
When you buy a stock, you own a small piece of a company. If the company grows, your investment grows too.

🎓 **How to Start**
1. Open a Demat account (Zerodha, Groww, or Upstox)
2. Start with just ₹1,000–₹5,000 to learn
3. Buy index funds first (Nifty 50 ETF) before individual stocks
4. Learn to read basic financial statements

📊 **Key Concepts**
• **P/E Ratio** — How much you pay per ₹1 of earnings (lower = cheaper)
• **Market Cap** — Total value of a company
• **Dividend** — Company shares profits with you
• **SIP** — Invest fixed amount monthly, avoids market timing

⚠️ **Avoid These Mistakes**
• Don't invest based on tips or rumors
• Don't put emergency funds in stocks
• Don't check portfolio daily — it creates anxiety
• Don't panic sell during market crashes

**Start with index funds. Learn for 6 months. Then explore individual stocks.**`,
  ],
  crypto: [
    `**Cryptocurrency — Honest Assessment:**

⚠️ **High Risk Warning**
Crypto is highly speculative. Only invest money you can completely afford to lose.

📖 **What You Should Know**
• Bitcoin and Ethereum are the most established (less volatile than smaller coins)
• Crypto markets can drop 50–80% in bear markets
• Regulatory uncertainty in many countries
• Not a replacement for traditional investments

🎯 **If You Still Want to Invest**
• Limit crypto to 5–10% of your total portfolio
• Stick to Bitcoin and Ethereum for less risk
• Use regulated exchanges (CoinDCX, WazirX, Coinbase)
• Never keep large amounts on exchanges (use hardware wallets)

💡 **My Recommendation**
Build a solid foundation first: emergency fund + index fund SIP. Then, if you understand crypto and accept the risks, a small position is okay.`,
  ],
  debt: [
    `**Get Out of Debt — Strategic Plan:**

🏔️ **Two Proven Methods**

**Avalanche Method (Mathematically Optimal)**
Pay minimums on all debts, throw extra money at highest-interest debt first.
Saves the most money in total interest.

**Snowball Method (Psychologically Easier)**
Pay minimums on all debts, throw extra money at smallest debt first.
Builds momentum and motivation.

📊 **Debt Priority Order**
1. High-interest credit cards (18–42% interest!) — URGENT
2. Personal loans (12–18% interest)
3. Car loans (8–12% interest)
4. Home loans (7–9% interest) — lowest priority

💡 **Boost Your Debt Payoff**
• Negotiate lower interest rates (banks often say yes!)
• Balance transfer to 0% promotional APR card
• Find additional income specifically for debt payoff
• Cut all non-essential spending until debt-free

**Freedom from debt = freedom to build wealth. Stay focused!**`,
  ],
  emergency: [
    `**Building Your Emergency Fund:**

🛡️ **Why It's Non-Negotiable**
Without an emergency fund, ANY unexpected expense (medical, car repair, job loss) forces you into debt. Your emergency fund prevents financial disasters.

💰 **How Much Do You Need?**
• Minimum: 1 month expenses
• Good: 3 months expenses
• Ideal: 6 months expenses (especially if self-employed)

📍 **Where to Keep It**
• High-yield savings account (earning 5–7% interest)
• Liquid mutual funds (slightly higher returns, still accessible)
• NOT in stocks (can drop 50% when you need it most)
• NOT in FDs (penalties for early withdrawal)

🎯 **Build It Fast**
• Set aside 10–20% of income until you hit your target
• Temporarily pause non-essential investments
• Sell unused items for a quick boost
• Any windfall (bonus, gift) → straight to emergency fund

**This fund buys you PEACE OF MIND. Priceless!**`,
  ],
  freelance: [
    `**Freelancing Success Guide:**

🎯 **Top In-Demand Freelance Skills 2024**
• Web development (React, Python) — ₹50,000–₹2,00,000/month
• UI/UX Design — ₹30,000–₹1,50,000/month
• Copywriting & Content — ₹20,000–₹80,000/month
• Digital Marketing / SEO — ₹25,000–₹1,00,000/month
• Video Editing — ₹20,000–₹80,000/month
• Data Analysis — ₹40,000–₹1,50,000/month

🚀 **Getting Your First Client**
1. Create portfolio with 3–5 sample projects
2. Start on Fiverr/Upwork with competitive pricing
3. Ask your network for referrals
4. Cold email 5 local businesses per day
5. Deliver exceptional work → get reviews → increase rates

💼 **Freelance Business Essentials**
• Always use contracts (even with friends)
• Charge 50% upfront for new clients
• Track all income for taxes
• Reinvest in skills and tools

**Your skills are worth real money. Start charging for them!**`,
  ],
  online: [
    `**Online Money-Making — Complete Guide:**

🌐 **Proven Online Income Streams**

📹 **Content Creation**
• YouTube: ₹7,000–₹30,000 per million views + sponsorships
• Instagram: ₹5,000–₹50,000 per sponsored post (10K+ followers)
• Blog: ₹20,000–₹2,00,000/month with good SEO traffic

💻 **Skill-Based Services**
• Web/app development, graphic design, copywriting
• Online courses and coaching
• Translation, transcription, virtual assistance

🛒 **Online Business**
• Dropshipping (sell without inventory)
• Print-on-demand (design → sell → ship automatically)
• Amazon FBA (sell on Amazon, they handle shipping)
• Digital products (once created, sell infinitely)

🎓 **Learning Resources**
• YouTube tutorials: Free for any skill
• Coursera/Udemy: Affordable professional courses
• Google Digital Garage: Free marketing certifications

**Pick ONE focus area. Master it. Then diversify!**`,
  ],
  general: [
    `**Hello! I'm your Money AI assistant 🤖💚**

I'm here to help you with ALL money-related questions! Here's what I can guide you on:

💰 **Earning Money** — Online & offline income ideas
🏦 **Saving Money** — Cut expenses, save more
📈 **Investing** — Grow your wealth over time
📊 **Budgeting** — Track and manage your money
🎓 **Learning** — Understand financial concepts
🚀 **Zero Investment** — Start earning with no money

**Try asking me:**
• "How can I earn money as a student?"
• "What should I invest in as a beginner?"
• "How do I create a budget?"
• "How to save ₹10,000 per month?"
• "How to start a business with no money?"

What financial question can I help you with today? 🌟`,
    `**I'm ready to help with your money questions!**

Here are some topics I excel at:

🎯 **Quick Answers for Common Questions:**
• Start investing → Open a Groww/Zerodha account, start SIP with ₹500
• Save more → Track expenses, apply 50/30/20 rule
• Earn online → Freelancing on Fiverr is the fastest start
• Budget → Use the Budget tab in this app!

Ask me anything specific — the more details you give, the better my advice! 💪`,
  ],
};

function detectCategory(message: string): AICategory {
  const lower = message.toLowerCase();

  if (
    lower.includes("crypto") ||
    lower.includes("bitcoin") ||
    lower.includes("ethereum")
  )
    return "crypto";
  if (
    lower.includes("stock") ||
    lower.includes("share market") ||
    lower.includes("equity")
  )
    return "stocks";
  if (
    lower.includes("debt") ||
    lower.includes("loan") ||
    lower.includes("credit card") ||
    lower.includes("emi")
  )
    return "debt";
  if (lower.includes("emergency") || lower.includes("emergency fund"))
    return "emergency";
  if (lower.includes("freelance") || lower.includes("freelancing"))
    return "freelance";
  if (
    lower.includes("business") ||
    lower.includes("startup") ||
    lower.includes("entrepreneur")
  )
    return "business";
  if (
    lower.includes("online") &&
    (lower.includes("earn") ||
      lower.includes("income") ||
      lower.includes("money"))
  )
    return "online";
  if (
    lower.includes("zero") ||
    lower.includes("no money") ||
    lower.includes("no investment") ||
    lower.includes("without investment")
  )
    return "zero_investment";
  if (
    lower.includes("student") ||
    lower.includes("college") ||
    lower.includes("university")
  )
    return "student";
  if (
    lower.includes("beginner") ||
    lower.includes("start") ||
    lower.includes("new to") ||
    lower.includes("first time")
  )
    return "beginner";
  if (
    lower.includes("invest") ||
    lower.includes("mutual fund") ||
    lower.includes("sip") ||
    lower.includes("fd") ||
    lower.includes("ppf")
  )
    return "invest";
  if (
    lower.includes("budget") ||
    lower.includes("expense") ||
    lower.includes("track") ||
    lower.includes("spending")
  )
    return "budget";
  if (
    lower.includes("save") ||
    lower.includes("saving") ||
    lower.includes("cut") ||
    lower.includes("reduce")
  )
    return "save";
  if (
    lower.includes("earn") ||
    lower.includes("income") ||
    lower.includes("money") ||
    lower.includes("job") ||
    lower.includes("work")
  )
    return "earn";

  return "general";
}

export function generateAIResponse(message: string): string {
  const category = detectCategory(message);
  const categoryResponses = responses[category];
  const response =
    categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
  return response;
}
