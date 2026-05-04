"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Financials;
const react_query_1 = require("@tanstack/react-query");
const uiStore_1 = require("../store/uiStore");
const statsService_1 = require("../services/statsService");
const charts_1 = require("../components/charts");
const formatters_1 = require("../utils/formatters");
function Financials() {
    const period = (0, uiStore_1.useUiStore)(s => s.period);
    const { data, isLoading } = (0, react_query_1.useQuery)({
        queryKey: ['stats', 'financials', period],
        queryFn: () => statsService_1.statsService.getFinancials(period),
    });
    if (isLoading || !data)
        return <div className="loading-row"><div className="spinner"/><span>Loading financials…</span></div>;
    const { totals, exp_pct, monthly } = data;
    return (<>
      <div className="metric-row">
        <div className="metric-mini">
          <div className="metric-mini-label">Total Revenue</div>
          <div className="metric-mini-value" style={{ color: 'var(--accent)' }}>{(0, formatters_1.fmt)(totals.revenue)}</div>
        </div>
        <div className="metric-mini">
          <div className="metric-mini-label">Gross Profit</div>
          <div className="metric-mini-value">{(0, formatters_1.fmt)(totals.profit)}</div>
        </div>
        <div className="metric-mini">
          <div className="metric-mini-label">Total Fuel</div>
          <div className="metric-mini-value" style={{ color: 'var(--warn)' }}>{(0, formatters_1.fmt)(totals.fuel)}</div>
        </div>
        <div className="metric-mini">
          <div className="metric-mini-label">Driver Pay</div>
          <div className="metric-mini-value" style={{ color: 'var(--accent2)' }}>{(0, formatters_1.fmt)(totals.driver_pay)}</div>
        </div>
      </div>

      <div className="row-2">
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Cost Breakdown — Monthly</div><div className="card-subtitle">Stacked by category</div></div>
          </div>
          <charts_1.CostStackedBar data={monthly}/>
        </div>
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Expense Split</div><div className="card-subtitle">% of revenue</div></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 8 }}>
            <charts_1.ExpenseDonut profit={exp_pct.profit} driverPay={exp_pct.driver_pay} fuel={exp_pct.fuel}/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
              {[
            { color: 'var(--accent)', label: 'Gross Profit', val: exp_pct.profit + '%' },
            { color: 'var(--accent2)', label: 'Driver Pay', val: exp_pct.driver_pay + '%' },
            { color: 'var(--warn)', label: 'Fuel', val: exp_pct.fuel + '%' },
        ].map(item => (<div className="legend-item" key={item.label}>
                  <div className="legend-left">
                    <div className="legend-dot" style={{ background: item.color }}/>
                    <span className="legend-name">{item.label}</span>
                  </div>
                  <span className="legend-val">{item.val}</span>
                </div>))}
            </div>
          </div>
        </div>
      </div>
    </>);
}
//# sourceMappingURL=Financials.js.map