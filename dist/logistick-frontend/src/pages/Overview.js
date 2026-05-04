"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Overview;
const react_query_1 = require("@tanstack/react-query");
const react_1 = require("react");
const uiStore_1 = require("../store/uiStore");
const statsService_1 = require("../services/statsService");
const charts_1 = require("../components/charts");
const formatters_1 = require("../utils/formatters");
function useLastUpdated(dataUpdatedAt) {
    const [label, setLabel] = (0, react_1.useState)('');
    (0, react_1.useEffect)(() => {
        const tick = () => {
            if (!dataUpdatedAt)
                return;
            const sec = Math.floor((Date.now() - dataUpdatedAt) / 1000);
            if (sec < 5)
                setLabel('just now');
            else if (sec < 60)
                setLabel(`${sec}s ago`);
            else
                setLabel(`${Math.floor(sec / 60)}m ago`);
        };
        tick();
        const id = setInterval(tick, 5000);
        return () => clearInterval(id);
    }, [dataUpdatedAt]);
    return label;
}
function Overview() {
    const period = (0, uiStore_1.useUiStore)(s => s.period);
    const { data: stats, isLoading: statsLoading, dataUpdatedAt } = (0, react_query_1.useQuery)({
        queryKey: ['stats', 'overview', period],
        queryFn: () => statsService_1.statsService.getOverview(period),
        refetchInterval: 30_000,
        staleTime: 20_000,
    });
    const { data: monthly, isLoading: monthlyLoading } = (0, react_query_1.useQuery)({
        queryKey: ['stats', 'monthly', period],
        queryFn: () => statsService_1.statsService.getMonthly(period),
        refetchInterval: 30_000,
        staleTime: 20_000,
    });
    const updatedLabel = useLastUpdated(dataUpdatedAt);
    const loading = statsLoading || monthlyLoading;
    if (loading && !stats) {
        return (<div className="loading-row">
        <div className="spinner"/>
        <span>Loading overview data…</span>
      </div>);
    }
    const s = stats;
    const m = monthly ?? [];
    return (<>
      
      <div className="refresh-bar">
        <div className="refresh-dot"/>
        <span>Auto-refresh every 30s · Updated {updatedLabel}</span>
      </div>

      
      <div className="summary-bar">
        <div className="summary-cell">
          <div className="summary-cell-label">Revenue</div>
          <div className="summary-cell-value">{(0, formatters_1.fmt)(s.revenue)}</div>
          <div className="summary-cell-sub">{(0, formatters_1.fmtN)(s.total_loads)} loads</div>
        </div>
        <div className="summary-cell">
          <div className="summary-cell-label">Gross Profit</div>
          <div className="summary-cell-value" style={{ color: 'var(--accent3)' }}>{(0, formatters_1.fmt)(s.profit)}</div>
          <div className="summary-cell-sub trend-up">{s.margin} margin</div>
        </div>
        <div className="summary-cell">
          <div className="summary-cell-label">Total Miles</div>
          <div className="summary-cell-value" style={{ color: 'var(--text)' }}>{(0, formatters_1.fmtN)(s.miles)}</div>
          <div className="summary-cell-sub">{s.rpm} RPM</div>
        </div>
        <div className="summary-cell">
          <div className="summary-cell-label">Fuel Cost/Mile</div>
          <div className="summary-cell-value" style={{ color: 'var(--warn)' }}>{s.fcpm}</div>
          <div className="summary-cell-sub">{(0, formatters_1.fmt)(s.fuel)} total</div>
        </div>
        <div className="summary-cell">
          <div className="summary-cell-label">Avg Rev/Load</div>
          <div className="summary-cell-value">{(0, formatters_1.fmt)(s.avg_rev_load)}</div>
          <div className="summary-cell-sub">all customers</div>
        </div>
        <div className="summary-cell">
          <div className="summary-cell-label">Cancel Rate</div>
          <div className="summary-cell-value" style={{ color: 'var(--danger)' }}>{(0, formatters_1.fmtN)(s.cancelled)}</div>
          <div className="summary-cell-sub trend-down">cancelled</div>
        </div>
      </div>

      
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Revenue</div>
          <div className="kpi-value" style={{ color: 'var(--accent)' }}>{(0, formatters_1.fmt)(s.revenue)}</div>
          <div className="kpi-sub">{(0, formatters_1.fmtN)(s.total_loads)} loads total</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Gross Profit</div>
          <div className="kpi-value">{(0, formatters_1.fmt)(s.profit)}</div>
          <div className="kpi-sub"><span className="kpi-up">{s.margin}</span>&nbsp;margin</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Total Miles</div>
          <div className="kpi-value">{(0, formatters_1.fmtN)(s.miles)}</div>
          <div className="kpi-sub">{s.rpm} revenue / mile</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Fuel Cost / Mile</div>
          <div className="kpi-value" style={{ color: 'var(--warn)' }}>{s.fcpm}</div>
          <div className="kpi-sub">{(0, formatters_1.fmt)(s.fuel)} total fuel spend</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Avg Rev / Load</div>
          <div className="kpi-value">{(0, formatters_1.fmt)(s.avg_rev_load)}</div>
          <div className="kpi-sub">across all customers</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Delivered</div>
          <div className="kpi-value" style={{ color: 'var(--accent)' }}>{(0, formatters_1.fmtN)(s.delivered)}</div>
          <div className="kpi-sub kpi-up">{s.delivery_rate} completion</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">In Transit</div>
          <div className="kpi-value" style={{ color: 'var(--blue)' }}>{(0, formatters_1.fmtN)(s.in_transit)}</div>
          <div className="kpi-sub">active shipments</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Cancelled</div>
          <div className="kpi-value" style={{ color: 'var(--danger)' }}>{(0, formatters_1.fmtN)(s.cancelled)}</div>
          <div className="kpi-sub kpi-down">cancel rate</div>
        </div>
      </div>

      
      <div className="row-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Revenue vs Profit — Monthly</div>
              <div className="card-subtitle">Last {period} · $ thousands</div>
            </div>
          </div>
          {m.length > 0 ? <charts_1.RevenueBarChart data={m}/> : <div className="loading-row"><div className="spinner"/></div>}
        </div>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Load Status</div>
              <div className="card-subtitle">Distribution by state</div>
            </div>
          </div>
          <div className="donut-wrap" style={{ marginTop: 8 }}>
            <div style={{ width: 120, height: 120, flexShrink: 0 }}>
              <charts_1.StatusDonut stats={s}/>
            </div>
            <div className="donut-legend">
              {[
            { color: 'var(--accent)', label: 'Delivered', val: s.delivered },
            { color: 'var(--blue)', label: 'In Transit', val: s.in_transit },
            { color: 'var(--warn)', label: 'Booked', val: s.booked },
            { color: 'var(--danger)', label: 'Cancelled', val: s.cancelled },
        ].map(item => (<div className="legend-item" key={item.label}>
                  <div className="legend-left">
                    <div className="legend-dot" style={{ background: item.color }}/>
                    <span className="legend-name">{item.label}</span>
                  </div>
                  <span className="legend-val">{(0, formatters_1.fmtN)(item.val)}</span>
                </div>))}
            </div>
          </div>
        </div>
      </div>

      
      <div className="row-3">
        <div className="card">
          <div className="card-header"><div><div className="card-title">Loads per Month</div><div className="card-subtitle">Volume trend</div></div></div>
          {m.length > 0 ? <charts_1.LoadsLineChart data={m}/> : <div className="loading-row"><div className="spinner"/></div>}
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Fuel Cost vs Miles</div><div className="card-subtitle">Efficiency tracking</div></div></div>
          {m.length > 0 ? <charts_1.FuelLineChart data={m}/> : <div className="loading-row"><div className="spinner"/></div>}
        </div>
      </div>
    </>);
}
//# sourceMappingURL=Overview.js.map