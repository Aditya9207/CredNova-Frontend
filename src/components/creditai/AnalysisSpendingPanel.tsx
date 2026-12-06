import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { CreditInsightsResponse } from "@/lib/creditApi";
import ChartBlocksSkeleton from "./ChartBlocksSkeleton";

const COLORS = ["#14110F", "#FF8A4C", "#D4A373", "#8C7A6B", "#FFB38A", "#A89F91"];
type Props = { insights: CreditInsightsResponse | null; loading: boolean; error: string | null; className?: string };

const DEFAULT_MOCK_SPENDING_CATEGORIES = [
  { category: "Food & dining", debits_inr: 38400, pct_of_debit_spend: 28.5 },
  { category: "Shopping", debits_inr: 29500, pct_of_debit_spend: 21.9 },
  { category: "Utilities & bills", debits_inr: 24200, pct_of_debit_spend: 18.0 },
  { category: "Travel & transport", debits_inr: 18800, pct_of_debit_spend: 14.0 },
  { category: "Entertainment", debits_inr: 13500, pct_of_debit_spend: 10.0 },
  { category: "Investments", debits_inr: 10200, pct_of_debit_spend: 7.6 },
];

/** Shared category-spend donut and data table for Analysis and Insights. */
export default function AnalysisSpendingPanel({ insights, loading, error, className = "" }: Props) {
  if (loading) {
    return <ChartBlocksSkeleton />;
  }

  if (error) {
    return (
      <section className="wirely-card cred-category border-amber-200 bg-amber-50/50">
        <h2 className="text-amber-900 font-semibold text-lg">Spending by category</h2>
        <p className="text-amber-700 text-sm mt-1">{error}</p>
      </section>
    );
  }

  const hasRealData = Boolean(insights?.spending_by_category?.length && insights?.total_debit_tracked_inr);
  const rows = hasRealData ? insights!.spending_by_category : DEFAULT_MOCK_SPENDING_CATEGORIES;
  const totalDebit = hasRealData ? insights!.total_debit_tracked_inr : 134600;

  return (
    <section className={`lisso-card w-full cn-stagger-2 ${className}`}>
      <header className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A7570] mb-1">Spending by category</p>
          <h2 className="text-lg font-semibold text-[#14110F] m-0">
            {insights?.llm_used ? "Spending & credit insights" : "Statement debit spend"}
          </h2>
        </div>
        <span className="text-xs text-[#7A7570] tabular-nums">
          Total tracked ₹{totalDebit.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </span>
      </header>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-[200px] h-[200px] shrink-0 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={rows} dataKey="debits_inr" nameKey="category" cx="50%" cy="50%" innerRadius="62%" outerRadius="86%" paddingAngle={3}>
                {rows.map((row, index) => <Cell key={row.category} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}`, "Spend"]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] uppercase tracking-wider text-[#7A7570]">Total</span>
            <span className="cn-display text-lg font-bold text-[#14110F] tabular-nums">
              ₹{Math.round(totalDebit / 1000)}k
            </span>
          </div>
        </div>
        <div className="flex-1 w-full min-w-0">
          {rows.map((row, index) => (
            <div key={row.category} className="grid grid-cols-[minmax(0,1fr)_auto_48px] items-center gap-3 py-2 border-b border-[#E6E2DD] last:border-0">
              <span className="flex items-center gap-2 text-xs text-[#7A7570] truncate">
                <i className="w-2 h-2 rounded-sm shrink-0 inline-block" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                {row.category}
              </span>
              <b className="text-xs font-semibold tabular-nums text-right text-[#14110F]">₹{row.debits_inr.toLocaleString("en-IN")}</b>
              <em className="text-xs text-[#7A7570] tabular-nums text-right not-italic w-12">{row.pct_of_debit_spend}%</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
