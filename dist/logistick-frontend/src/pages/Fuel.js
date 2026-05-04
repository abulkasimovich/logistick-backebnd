"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Fuel;
const react_query_1 = require("@tanstack/react-query");
const uiStore_1 = require("../store/uiStore");
const statsService_1 = require("../services/statsService");
const charts_1 = require("../components/charts");
const formatters_1 = require("../utils/formatters");
function Fuel() {
    const period = (0, uiStore_1.useUiStore)(s => s.period);
    const { data: monthly, isLoading } = (0, react_query_1.useQuery)({
        queryKey: ['stats', 'monthly', period],
        queryFn: () => statsService_1.statsService.getMonthly(period),
    });
    if (isLoading)
        return <div className="loading-row"><div className="spinner"/><span>Loading fuel data…</span></div>;
    const m = monthly ?? [];
    const totalFuel = m.reduce((s, x) => s + x.fuel, 0);
    const totalMiles = m.reduce((s, x) => s + x.miles, 0);
    const fcpm = totalMiles > 0 ? (totalFuel / totalMiles).toFixed(2) : '0.00';
    const avgFuel = m.length ? totalFuel / m.length : 0;
    return (<>
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 16 }}>
        <div className="kpi-card">
          <div className="kpi-label">Total Fuel Spend</div>
          <div className="kpi-value" style={{ color: 'var(--warn)' }}>{(0, formatters_1.fmt)(totalFuel)}</div>
          <div className="kpi-sub">last {period}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Fuel Cost / Mile</div>
          <div className="kpi-value">${fcpm}</div>
          <div className="kpi-sub">fleet average</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Miles</div>
          <div className="kpi-value">{(totalMiles / 1000).toFixed(0)}K</div>
          <div className="kpi-sub">driven</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Avg Monthly Fuel</div>
          <div className="kpi-value">{(0, formatters_1.fmt)(avgFuel)}</div>
          <div className="kpi-sub">per month</div>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div><div className="card-title">Fuel Cost vs Miles — Monthly Trend</div><div className="card-subtitle">Last {period}</div></div>
        </div>
        {m.length > 0 && <charts_1.FuelLineChart data={m}/>}
      </div>
    </>);
}
//# sourceMappingURL=Fuel.js.map