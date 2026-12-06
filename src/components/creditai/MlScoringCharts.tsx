import { Activity, Zap } from "lucide-react";

type ModelOut = {
  credit_score: number;
  risk_probability: number;
  risk_level: string;
};

type Props = {
  modelPayload: Record<string, unknown> | undefined;
  modelOutput: ModelOut;
  statementMetrics?: Record<string, unknown>;
};

function num(v: unknown, fallback = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function buildNormalizedFeatureRows(payload: Record<string, unknown>) {
  const cibil = num(payload.CIBIL_score);
  const util = num(payload.credit_utilization);
  const cash = num(payload.cash_transaction_ratio);
  const upi = num(payload.upi_transactions_monthly);
  const age = num(payload.age);
  const income = num(payload.annual_income);

  return [
    { key: "CIBIL (or proxy)", short: "CIBIL", raw: cibil, norm: Math.min(100, (cibil / 900) * 100) },
    { key: "Credit utilisation", short: "Util", raw: util, norm: Math.min(100, util * 100) },
    { key: "Cash txn ratio", short: "Cash", raw: cash, norm: Math.min(100, cash * 100) },
    { key: "UPI / month", short: "UPI/mo", raw: upi, norm: Math.min(100, upi * 2.5) },
    { key: "Age", short: "Age", raw: age, norm: Math.min(100, age) },
    { key: "Income (scaled)", short: "Income", raw: income, norm: Math.min(100, (income / 2_000_000) * 100) },
  ];
}

export default function MlScoringCharts({ modelPayload, modelOutput, statementMetrics }: Props) {
  const payload = modelPayload || {};
  const chartRows = buildNormalizedFeatureRows(payload);
  const monthlyUpi = num(statementMetrics?.monthly_upi);
  const cashRatio = num(statementMetrics?.cash_transaction_ratio);
  const riskPct = Number.isFinite(modelOutput.risk_probability)
    ? `${(modelOutput.risk_probability * 100).toFixed(1)}%`
    : "—";

  return (
    <div className="lisso-card">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-[#14110F]" />
          <h3 className="text-[16px] font-semibold text-[#14110F] m-0">ML scoring branch</h3>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EFEDEA] text-[#7A7570]">
          Remote /predict
        </span>
      </div>

      {/* Three equal stat tiles */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="p-3.5 rounded-2xl bg-[#EFEDEA]/60 border border-[#E6E2DD]">
          <div className="text-[11px] text-[#7A7570]">Model score</div>
          <div className="cn-display text-2xl font-bold text-[#14110F] tabular-nums mt-0.5">
            {modelOutput.credit_score}
          </div>
        </div>
        <div className="p-3.5 rounded-2xl bg-[#EFEDEA]/60 border border-[#E6E2DD]">
          <div className="text-[11px] text-[#7A7570]">Est. risk</div>
          <div className="cn-display text-2xl font-bold text-[#DC2626] tabular-nums mt-0.5">
            {riskPct}
          </div>
        </div>
        <div className="p-3.5 rounded-2xl bg-[#EFEDEA]/60 border border-[#E6E2DD]">
          <div className="text-[11px] text-[#7A7570]">Band</div>
          <div className="cn-display text-2xl font-bold text-[#14110F] mt-0.5">
            {modelOutput.risk_level}
          </div>
        </div>
      </div>

      {/* Signals strip */}
      <div className="flex flex-wrap items-center gap-4 px-3.5 py-2.5 rounded-xl bg-[#EFEDEA]/50 border border-[#E6E2DD] mb-5 text-xs text-[#7A7570]">
        <span className="inline-flex items-center gap-1.5">
          <Zap size={13} className="text-[#14110F]" />
          UPI / month: <strong className="text-[#14110F] tabular-nums">{monthlyUpi}</strong>
        </span>
        <span>
          Cash ratio: <strong className="text-[#14110F] tabular-nums">{(cashRatio * 100).toFixed(1)}%</strong>
        </span>
      </div>

      {/* Feature mix bars */}
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A7570] mb-3">
          Feature mix (0–100 illustrative scale)
        </div>
        <div className="space-y-3">
          {chartRows.map((row) => {
            const pct = Math.max(0, Math.min(100, Math.round(row.norm)));
            return (
              <div key={row.key} className="grid grid-cols-[72px_minmax(0,1fr)_36px] items-center gap-3 text-xs">
                <span className="text-[#7A7570] truncate">{row.short}</span>
                <div className="h-2.5 rounded-full bg-[#E6E2DD] overflow-hidden">
                  {pct > 0 ? (
                    <div
                      className="h-full rounded-full bg-[#14110F] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  ) : null}
                </div>
                <span className="text-right font-medium text-[#14110F] tabular-nums">{pct}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
