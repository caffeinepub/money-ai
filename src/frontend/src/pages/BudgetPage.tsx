import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DollarSign,
  Loader2,
  Plus,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddBudgetEntry, useGetBudgetSummary } from "../hooks/useQueries";

const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Gift",
  "Other",
];
const EXPENSE_CATEGORIES = [
  "Food",
  "Rent",
  "Transport",
  "Shopping",
  "Entertainment",
  "Health",
  "Education",
  "Bills",
  "Other",
];

export default function BudgetPage() {
  const [entryType, setEntryType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const { data: summary, isLoading } = useGetBudgetSummary();
  const addEntry = useAddBudgetEntry();

  const totalIncome = summary?.totalIncome ?? 0;
  const totalExpenses = summary?.totalExpenses ?? 0;
  const netBalance = totalIncome - totalExpenses;
  const savingsRate =
    totalIncome > 0
      ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
      : 0;
  const spentPercent =
    totalIncome > 0
      ? Math.min(100, Math.round((totalExpenses / totalIncome) * 100))
      : 0;

  const handleAdd = async () => {
    const amt = Number.parseFloat(amount);
    if (Number.isNaN(amt) || amt <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    if (!category) {
      toast.error("Please select a category");
      return;
    }
    await addEntry.mutateAsync({ entryType, category, amount: amt });
    setAmount("");
    setCategory("");
    toast.success(
      `${entryType === "income" ? "Income" : "Expense"} added successfully!`,
    );
  };

  return (
    <div className="flex flex-col bg-background min-h-full">
      {/* Header */}
      <div className="gradient-brand px-4 pt-12 pb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">
          Budget Tracker
        </h1>
        <p className="text-white/70 text-sm">Manage your income & expenses</p>

        {/* Balance Cards */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="bg-white/20 rounded-2xl p-3 text-center">
            <TrendingUp className="w-4 h-4 text-green-300 mx-auto mb-1" />
            <p className="text-white text-xs opacity-80">Income</p>
            <p className="text-white font-bold text-sm">
              ₹{totalIncome.toLocaleString()}
            </p>
          </div>
          <div className="bg-white/20 rounded-2xl p-3 text-center">
            <TrendingDown className="w-4 h-4 text-red-300 mx-auto mb-1" />
            <p className="text-white text-xs opacity-80">Expenses</p>
            <p className="text-white font-bold text-sm">
              ₹{totalExpenses.toLocaleString()}
            </p>
          </div>
          <div className="bg-white/20 rounded-2xl p-3 text-center">
            <DollarSign className="w-4 h-4 text-yellow-300 mx-auto mb-1" />
            <p className="text-white text-xs opacity-80">Balance</p>
            <p
              className={`font-bold text-sm ${netBalance >= 0 ? "text-green-200" : "text-red-200"}`}
            >
              ₹{netBalance.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-5">
        {/* Spending Progress */}
        {totalIncome > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl p-4 shadow-card"
          >
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold text-sm">Spending Overview</p>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  savingsRate >= 20
                    ? "bg-primary/10 text-primary"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                {savingsRate}% saved
              </span>
            </div>
            <Progress value={spentPercent} className="h-3" />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-muted-foreground">₹0</span>
              <span className="text-xs text-muted-foreground">
                ₹{totalIncome.toLocaleString()}
              </span>
            </div>
          </motion.div>
        )}

        {/* Add Entry Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-4 shadow-card"
        >
          <h3 className="font-semibold mb-4">Add New Entry</h3>

          {/* Type Toggle */}
          <div className="flex bg-muted rounded-xl p-1 mb-4">
            <button
              type="button"
              onClick={() => {
                setEntryType("income");
                setCategory("");
              }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                entryType === "income"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
              data-ocid="budget.toggle"
            >
              ↑ Income
            </button>
            <button
              type="button"
              onClick={() => {
                setEntryType("expense");
                setCategory("");
              }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                entryType === "expense"
                  ? "bg-destructive text-destructive-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
              data-ocid="budget.toggle"
            >
              ↓ Expense
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="budget-amount"
                className="text-xs font-medium text-muted-foreground mb-1 block"
              >
                Amount (₹)
              </label>
              <Input
                id="budget-amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-xl"
                data-ocid="budget.input"
              />
            </div>
            <div>
              <label
                htmlFor="budget-category"
                className="text-xs font-medium text-muted-foreground mb-1 block"
              >
                Category
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger
                  id="budget-category"
                  className="rounded-xl"
                  data-ocid="budget.select"
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {(entryType === "income"
                    ? INCOME_CATEGORIES
                    : EXPENSE_CATEGORIES
                  ).map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleAdd}
              disabled={addEntry.isPending}
              className="w-full rounded-xl gradient-brand border-0 h-11"
              data-ocid="budget.submit_button"
            >
              {addEntry.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Plus className="w-4 h-4 mr-2" />
              )}
              Add {entryType === "income" ? "Income" : "Expense"}
            </Button>
          </div>
        </motion.div>

        {/* Financial Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl p-4 shadow-card"
        >
          <h3 className="font-semibold mb-4">Financial Health</h3>
          {isLoading ? (
            <div
              data-ocid="budget.loading_state"
              className="flex justify-center py-4"
            >
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-3">
              {[
                {
                  label: "Monthly Savings Goal",
                  target: totalIncome * 0.2,
                  current: Math.max(0, netBalance),
                  color: "bg-primary",
                },
                {
                  label: "Emergency Fund Progress",
                  target: totalExpenses * 3,
                  current: Math.max(0, netBalance),
                  color: "bg-blue-500",
                },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">
                      {metric.label}
                    </span>
                    <span className="font-medium">
                      {metric.target > 0
                        ? Math.round((metric.current / metric.target) * 100)
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${metric.color} rounded-full transition-all`}
                      style={{
                        width: `${metric.target > 0 ? Math.min(100, (metric.current / metric.target) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Tips */}
        <div className="bg-primary/5 rounded-2xl p-4 border border-primary/20">
          <p className="text-primary font-semibold text-sm mb-2">
            💡 Budget Tip
          </p>
          <p className="text-sm text-foreground">
            Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings. Even
            saving ₹100/day = ₹3,000/month!
          </p>
        </div>
      </div>
    </div>
  );
}
