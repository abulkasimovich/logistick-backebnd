"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Loads;
const react_1 = require("react");
const react_query_1 = require("@tanstack/react-query");
const react_hook_form_1 = require("react-hook-form");
const zod_1 = require("@hookform/resolvers/zod");
const zod_2 = require("zod");
const react_hot_toast_1 = require("react-hot-toast");
const loadsService_1 = require("../services/loadsService");
const statsService_1 = require("../services/statsService");
const useDebounce_1 = require("../hooks/useDebounce");
const authStore_1 = require("../store/authStore");
const formatters_1 = require("../utils/formatters");
const STATUS_LABELS = {
    delivered: 'pill-green', in_transit: 'pill-blue', booked: 'pill-warn', cancelled: 'pill-red',
};
const loadSchema = zod_2.z.object({
    origin: zod_2.z.string().min(2),
    destination: zod_2.z.string().min(2),
    truck_type: zod_2.z.string().min(2),
    miles: zod_2.z.coerce.number().min(1),
    revenue: zod_2.z.coerce.number().min(1),
    fuel_cost: zod_2.z.coerce.number().min(0),
    driver_pay: zod_2.z.coerce.number().min(0),
    driver_id: zod_2.z.string().optional(),
    customer_id: zod_2.z.string().optional(),
    status: zod_2.z.enum(['delivered', 'in_transit', 'booked', 'cancelled']),
});
function Loads() {
    const qc = (0, react_query_1.useQueryClient)();
    const hasRole = (0, authStore_1.useAuthStore)(s => s.hasRole);
    const canEdit = hasRole('admin', 'dispatcher');
    const [page, setPage] = (0, react_1.useState)(1);
    const [status, setStatus] = (0, react_1.useState)('');
    const [search, setSearch] = (0, react_1.useState)('');
    const debouncedSearch = (0, useDebounce_1.useDebounce)(search, 400);
    const [showModal, setShowModal] = (0, react_1.useState)(false);
    const [editing, setEditing] = (0, react_1.useState)(null);
    const { data, isLoading } = (0, react_query_1.useQuery)({
        queryKey: ['loads', { page, status, search: debouncedSearch }],
        queryFn: () => loadsService_1.loadsService.getAll({ page, limit: 20, status: status || undefined, search: debouncedSearch || undefined }),
    });
    const { data: drivers } = (0, react_query_1.useQuery)({ queryKey: ['drivers'], queryFn: () => statsService_1.driversService.getAll() });
    const { data: customers } = (0, react_query_1.useQuery)({ queryKey: ['customers'], queryFn: () => statsService_1.customersService.getAll() });
    const { register, handleSubmit, reset, formState: { errors } } = (0, react_hook_form_1.useForm)({
        resolver: (0, zod_1.zodResolver)(loadSchema),
        defaultValues: { status: 'booked', miles: 0, revenue: 0, fuel_cost: 0, driver_pay: 0 },
    });
    const createMutation = (0, react_query_1.useMutation)({
        mutationFn: loadsService_1.loadsService.create,
        onSuccess: () => { qc.invalidateQueries({ queryKey: ['loads'] }); react_hot_toast_1.default.success('Load created'); closeModal(); },
        onError: () => react_hot_toast_1.default.error('Failed to create load'),
    });
    const updateMutation = (0, react_query_1.useMutation)({
        mutationFn: ({ id, data }) => loadsService_1.loadsService.update(id, data),
        onSuccess: () => { qc.invalidateQueries({ queryKey: ['loads'] }); react_hot_toast_1.default.success('Load updated'); closeModal(); },
        onError: () => react_hot_toast_1.default.error('Failed to update load'),
    });
    const deleteMutation = (0, react_query_1.useMutation)({
        mutationFn: loadsService_1.loadsService.remove,
        onSuccess: () => { qc.invalidateQueries({ queryKey: ['loads'] }); react_hot_toast_1.default.success('Load deleted'); },
        onError: () => react_hot_toast_1.default.error('Failed to delete load'),
    });
    function openCreate() { reset({ status: 'booked', miles: 0, revenue: 0, fuel_cost: 0, driver_pay: 0 }); setEditing(null); setShowModal(true); }
    function openEdit(load) { reset(load); setEditing(load); setShowModal(true); }
    function closeModal() { setShowModal(false); setEditing(null); reset(); }
    function onSubmit(data) {
        if (editing)
            updateMutation.mutate({ id: editing.id, data });
        else
            createMutation.mutate(data);
    }
    const loads = data?.data ?? [];
    const meta = data?.meta;
    const totalPages = meta?.totalPages ?? 1;
    return (<>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div className="search-box">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Search load number…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}/>
        </div>
        <div className="tab-group">
          {['', 'delivered', 'in_transit', 'booked', 'cancelled'].map(s => (<button key={s} className={`tab-btn${status === s ? ' active' : ''}`} onClick={() => { setStatus(s); setPage(1); }}>
              {s === '' ? 'All' : s.replace('_', ' ')}
            </button>))}
        </div>
        <div style={{ flex: 1 }}/>
        {canEdit && (<button className="btn btn-primary" onClick={openCreate}>
            <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Load
          </button>)}
      </div>

      
      <div className="card">
        <div className="table-scroll" style={{ maxHeight: 'calc(100vh - 260px)' }}>
          {isLoading ? (<div className="loading-row"><div className="spinner"/><span>Loading loads…</span></div>) : loads.length === 0 ? (<div className="empty-state">
              <svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 4v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              <p>No loads found</p>
            </div>) : (<table className="data-table">
              <thead>
                <tr>
                  <th>Load #</th><th>Status</th><th>Origin</th><th>Destination</th>
                  <th>Driver</th><th>Customer</th><th>Miles</th><th>Revenue</th><th>Date</th>
                  {canEdit && <th />}
                </tr>
              </thead>
              <tbody>
                {loads.map(load => (<tr key={load.id}>
                    <td><span style={{ fontFamily: 'var(--mono)', fontWeight: 600, color: 'var(--accent)' }}>{load.load_number}</span></td>
                    <td><span className={`pill ${STATUS_LABELS[load.status] || ''}`}>{load.status.replace('_', ' ')}</span></td>
                    <td style={{ color: 'var(--muted)' }}>{load.origin}</td>
                    <td style={{ color: 'var(--muted)' }}>{load.destination}</td>
                    <td style={{ fontWeight: 500 }}>{load.driver?.name ?? '—'}</td>
                    <td style={{ color: 'var(--muted)' }}>{load.customer?.name ?? '—'}</td>
                    <td className="num">{Number(load.miles).toLocaleString()}</td>
                    <td className="num" style={{ color: 'var(--accent)' }}>{(0, formatters_1.fmt)(Number(load.revenue))}</td>
                    <td style={{ color: 'var(--muted)' }}>{(0, formatters_1.fmtDate)(load.created_at)}</td>
                    {canEdit && (<td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button className="btn btn-ghost" style={{ padding: '4px 8px' }} onClick={() => openEdit(load)}>Edit</button>
                          <button className="btn btn-danger" style={{ padding: '4px 8px' }} onClick={() => { if (confirm('Delete this load?'))
                    deleteMutation.mutate(load.id); }}>Del</button>
                        </div>
                      </td>)}
                  </tr>))}
              </tbody>
            </table>)}
        </div>

        
        {meta && (<div className="pagination">
            <span className="page-info">{meta.total} loads · page {meta.page} / {totalPages}</span>
            <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                return <button key={p} className={`page-btn${page === p ? ' active' : ''}`} onClick={() => setPage(p)}>{p}</button>;
            })}
            <button className="page-btn" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>›</button>
          </div>)}
      </div>

      
      {showModal && (<div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget)
            closeModal(); }}>
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">{editing ? 'Edit Load' : 'New Load'}</span>
              <button className="modal-close" onClick={closeModal}><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Origin</label>
                  <input className="form-input" {...register('origin')} placeholder="Phoenix, AZ"/>
                  {errors.origin && <span className="form-error">{errors.origin.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Destination</label>
                  <input className="form-input" {...register('destination')} placeholder="Chicago, IL"/>
                  {errors.destination && <span className="form-error">{errors.destination.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Truck Type</label>
                  <select className="form-select" {...register('truck_type')}>
                    {['Flatbed', 'Tanker', 'Reefer', 'Box Truck', 'Semi-Truck'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" {...register('status')}>
                    <option value="booked">Booked</option>
                    <option value="in_transit">In Transit</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Miles</label>
                  <input className="form-input" type="number" {...register('miles')}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Revenue ($)</label>
                  <input className="form-input" type="number" {...register('revenue')}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Fuel Cost ($)</label>
                  <input className="form-input" type="number" {...register('fuel_cost')}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Driver Pay ($)</label>
                  <input className="form-input" type="number" {...register('driver_pay')}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Driver</label>
                  <select className="form-select" {...register('driver_id')}>
                    <option value="">— Select Driver —</option>
                    {(drivers ?? []).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Customer</label>
                  <select className="form-select" {...register('customer_id')}>
                    <option value="">— Select Customer —</option>
                    {(customers ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={createMutation.isPending || updateMutation.isPending}>
                  {(createMutation.isPending || updateMutation.isPending) && <span className="spinner" style={{ width: 12, height: 12, borderTopColor: '#0d0f14' }}/>}
                  {editing ? 'Save Changes' : 'Create Load'}
                </button>
              </div>
            </form>
          </div>
        </div>)}
    </>);
}
//# sourceMappingURL=Loads.js.map