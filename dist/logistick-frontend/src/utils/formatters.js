"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fmt = fmt;
exports.fmtN = fmtN;
exports.fmtDate = fmtDate;
exports.rankCls = rankCls;
function fmt(n) {
    if (n >= 1_000_000)
        return '$' + (n / 1_000_000).toFixed(1) + 'M';
    if (n >= 1_000)
        return '$' + (n / 1_000).toFixed(0) + 'K';
    return '$' + n.toFixed(0);
}
function fmtN(n) {
    if (n >= 1_000_000)
        return (n / 1_000_000).toFixed(1) + 'M';
    if (n >= 1_000)
        return (n / 1_000).toFixed(0) + 'K';
    return String(n);
}
function fmtDate(d) {
    if (!d)
        return '—';
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function rankCls(r) {
    if (r === 1)
        return 'gold';
    if (r === 2)
        return 'silver';
    if (r === 3)
        return 'bronze';
    return '';
}
//# sourceMappingURL=formatters.js.map