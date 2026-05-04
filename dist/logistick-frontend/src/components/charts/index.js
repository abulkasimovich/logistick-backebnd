"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RevenueBarChart = RevenueBarChart;
exports.LoadsLineChart = LoadsLineChart;
exports.FuelLineChart = FuelLineChart;
exports.StatusDonut = StatusDonut;
exports.DriversBarChart = DriversBarChart;
exports.DispatchersBarChart = DispatchersBarChart;
exports.CustomerDonut = CustomerDonut;
exports.CostStackedBar = CostStackedBar;
exports.ExpenseDonut = ExpenseDonut;
const chart_js_1 = require("chart.js");
const react_chartjs_2_1 = require("react-chartjs-2");
const formatters_1 = require("../../utils/formatters");
chart_js_1.Chart.register(chart_js_1.CategoryScale, chart_js_1.LinearScale, chart_js_1.BarElement, chart_js_1.LineElement, chart_js_1.PointElement, chart_js_1.ArcElement, chart_js_1.Title, chart_js_1.Tooltip, chart_js_1.Legend, chart_js_1.Filler);
const TOOLTIP = {
    backgroundColor: '#1a1e28',
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    bodyColor: '#e8eaf0',
    titleColor: '#6b7280',
    padding: 10,
};
const AXIS = {
    grid: { color: 'rgba(255,255,255,0.04)' },
    ticks: { color: '#6b7280', font: { size: 10, family: 'DM Sans' } },
};
function RevenueBarChart({ data }) {
    return (<react_chartjs_2_1.Bar data={{
            labels: data.map(d => d.month),
            datasets: [
                { label: 'Revenue', data: data.map(d => d.revenue), backgroundColor: 'rgba(0,200,150,0.15)', borderColor: '#00c896', borderWidth: 1.5, borderRadius: 4 },
                { label: 'Profit', data: data.map(d => d.profit), backgroundColor: 'rgba(59,130,246,0.15)', borderColor: '#3b82f6', borderWidth: 1.5, borderRadius: 4 },
            ],
        }} options={{
            responsive: true, maintainAspectRatio: true,
            interaction: { mode: 'index' },
            plugins: {
                legend: { display: true, labels: { color: '#6b7280', font: { size: 10 }, boxWidth: 8, padding: 12 } },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${(0, formatters_1.fmt)(ctx.raw)}` } },
            },
            scales: {
                x: AXIS,
                y: { ...AXIS, ticks: { ...AXIS.ticks, callback: (v) => '$' + (Number(v) >= 1000 ? (Number(v) / 1000).toFixed(0) + 'K' : v) } },
            },
        }}/>);
}
function LoadsLineChart({ data }) {
    return (<react_chartjs_2_1.Line data={{
            labels: data.map(d => d.month),
            datasets: [{
                    label: 'Loads', data: data.map(d => d.loads),
                    borderColor: '#00c896', backgroundColor: 'rgba(0,200,150,0.08)',
                    tension: 0.4, fill: true, pointRadius: 3, pointBackgroundColor: '#00c896',
                }],
        }} options={{
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false }, tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` Loads: ${ctx.raw}` } } },
            scales: { x: AXIS, y: { ...AXIS, ticks: { ...AXIS.ticks, callback: v => v } } },
        }}/>);
}
function FuelLineChart({ data }) {
    return (<react_chartjs_2_1.Line data={{
            labels: data.map(d => d.month),
            datasets: [
                { label: 'Fuel Cost', data: data.map(d => d.fuel), borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.08)', tension: 0.4, pointRadius: 3, yAxisID: 'y' },
                { label: 'Miles', data: data.map(d => d.miles), borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.08)', tension: 0.4, pointRadius: 3, yAxisID: 'y1' },
            ],
        }} options={{
            responsive: true, maintainAspectRatio: true,
            interaction: { mode: 'index' },
            plugins: {
                legend: { display: true, labels: { color: '#6b7280', font: { size: 10 }, boxWidth: 8, padding: 12 } },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ctx.datasetIndex === 0 ? ` Fuel: ${(0, formatters_1.fmt)(ctx.raw)}` : ` Miles: ${ctx.raw.toLocaleString()}` } },
            },
            scales: {
                x: AXIS,
                y: { ...AXIS, ticks: { ...AXIS.ticks, callback: v => (0, formatters_1.fmt)(Number(v)) } },
                y1: { position: 'right', grid: { display: false }, ticks: { color: '#3b82f6', font: { size: 10 }, callback: v => (Number(v) / 1000).toFixed(0) + 'K mi' } },
            },
        }}/>);
}
function StatusDonut({ stats }) {
    return (<react_chartjs_2_1.Doughnut data={{
            datasets: [{
                    data: [stats.delivered, stats.in_transit, stats.booked, stats.cancelled],
                    backgroundColor: ['#00c896', '#3b82f6', '#f59e0b', '#ef4444'],
                    borderWidth: 0, hoverOffset: 4,
                }],
        }} options={{
            cutout: '72%',
            plugins: {
                legend: { display: false },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` ${ctx.raw?.toLocaleString()}` } },
            },
        }}/>);
}
function DriversBarChart({ labels, values }) {
    return (<react_chartjs_2_1.Bar data={{
            labels,
            datasets: [{ data: values, backgroundColor: 'rgba(0,200,150,0.2)', borderColor: '#00c896', borderWidth: 1.5, borderRadius: 4 }],
        }} options={{
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false }, tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` Revenue: ${(0, formatters_1.fmt)(ctx.raw)}` } } },
            scales: { x: AXIS, y: { ...AXIS, ticks: { ...AXIS.ticks, callback: v => (0, formatters_1.fmt)(Number(v)) } } },
        }}/>);
}
function DispatchersBarChart({ labels, revenues, profits }) {
    return (<react_chartjs_2_1.Bar data={{
            labels,
            datasets: [
                { label: 'Revenue', data: revenues, backgroundColor: 'rgba(59,130,246,0.2)', borderColor: '#3b82f6', borderWidth: 1.5, borderRadius: 4 },
                { label: 'Profit', data: profits, backgroundColor: 'rgba(0,200,150,0.2)', borderColor: '#00c896', borderWidth: 1.5, borderRadius: 4 },
            ],
        }} options={{
            responsive: true, maintainAspectRatio: true,
            interaction: { mode: 'index' },
            plugins: {
                legend: { display: true, labels: { color: '#6b7280', font: { size: 10 }, boxWidth: 8, padding: 12 } },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${(0, formatters_1.fmt)(ctx.raw)}` } },
            },
            scales: { x: AXIS, y: { ...AXIS, ticks: { ...AXIS.ticks, callback: v => (0, formatters_1.fmt)(Number(v)) } } },
        }}/>);
}
function CustomerDonut({ labels, values }) {
    const colors = ['#00c896', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    return (<react_chartjs_2_1.Doughnut data={{ labels, datasets: [{ data: values, backgroundColor: colors, borderWidth: 0, hoverOffset: 4 }] }} options={{
            cutout: '60%',
            plugins: {
                legend: { display: true, position: 'bottom', labels: { color: '#6b7280', font: { size: 10, family: 'DM Sans' }, boxWidth: 8, padding: 10 } },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` ${ctx.raw} loads` } },
            },
        }}/>);
}
function CostStackedBar({ data }) {
    return (<react_chartjs_2_1.Bar data={{
            labels: data.map(d => d.month),
            datasets: [
                { label: 'Profit', data: data.map(d => d.profit), backgroundColor: 'rgba(0,200,150,0.3)', borderColor: '#00c896', borderWidth: 1.5, borderRadius: 4, stack: 'a' },
                { label: 'Driver Pay', data: data.map(d => d.driver_pay), backgroundColor: 'rgba(59,130,246,0.3)', borderColor: '#3b82f6', borderWidth: 1.5, stack: 'a' },
                { label: 'Fuel', data: data.map(d => d.fuel), backgroundColor: 'rgba(245,158,11,0.3)', borderColor: '#f59e0b', borderWidth: 1.5, stack: 'a' },
            ],
        }} options={{
            responsive: true, maintainAspectRatio: true,
            interaction: { mode: 'index' },
            plugins: {
                legend: { display: true, labels: { color: '#6b7280', font: { size: 10 }, boxWidth: 8, padding: 12 } },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${(0, formatters_1.fmt)(ctx.raw)}` } },
            },
            scales: { x: AXIS, y: { ...AXIS, stacked: true, ticks: { ...AXIS.ticks, callback: v => (0, formatters_1.fmt)(Number(v)) } } },
        }}/>);
}
function ExpenseDonut({ profit, driverPay, fuel }) {
    return (<react_chartjs_2_1.Doughnut width={160} height={160} data={{
            datasets: [{ data: [profit, driverPay, fuel], backgroundColor: ['#00c896', '#3b82f6', '#f59e0b'], borderWidth: 0, hoverOffset: 4 }],
        }} options={{
            cutout: '70%',
            plugins: {
                legend: { display: false },
                tooltip: { ...TOOLTIP, callbacks: { label: ctx => ` ${ctx.raw}%` } },
            },
        }}/>);
}
//# sourceMappingURL=index.js.map