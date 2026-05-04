"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSocket = useSocket;
const react_1 = require("react");
const socket_io_client_1 = require("socket.io-client");
const react_query_1 = require("@tanstack/react-query");
const authStore_1 = require("../store/authStore");
const uiStore_1 = require("../store/uiStore");
function useSocket() {
    const queryClient = (0, react_query_1.useQueryClient)();
    const token = (0, authStore_1.useAuthStore)(s => s.token);
    const addNotification = (0, uiStore_1.useUiStore)(s => s.addNotification);
    (0, react_1.useEffect)(() => {
        if (!token)
            return;
        const socket = (0, socket_io_client_1.io)(import.meta.env.VITE_WS_URL || 'http://localhost:3000', {
            auth: { token },
            transports: ['websocket'],
        });
        socket.emit('subscribe:room', { room: 'loads' });
        socket.emit('subscribe:room', { room: 'stats' });
        socket.on('load:created', () => {
            queryClient.invalidateQueries({ queryKey: ['loads'] });
            queryClient.invalidateQueries({ queryKey: ['stats'] });
        });
        socket.on('load:delivered', (load) => {
            queryClient.invalidateQueries({ queryKey: ['loads'] });
            queryClient.invalidateQueries({ queryKey: ['stats'] });
            addNotification({
                title: `Load ${load.load_number} delivered`,
                body: `${load.driver?.name ?? 'Driver'} → ${load.destination}`,
                type: 'success',
            });
        });
        socket.on('stats:updated', (stats) => {
            queryClient.setQueryData(['stats', 'overview', '12M'], stats);
        });
        socket.on('notification:new', (n) => {
            addNotification({ title: n.title, body: n.body, type: n.type ?? 'info' });
        });
        return () => { socket.disconnect(); };
    }, [token]);
}
//# sourceMappingURL=useSocket.js.map