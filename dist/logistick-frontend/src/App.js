"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_router_dom_1 = require("react-router-dom");
const authStore_1 = require("./store/authStore");
const AppLayout_1 = require("./components/layout/AppLayout");
const Login_1 = require("./pages/Login");
const Overview_1 = require("./pages/Overview");
const Loads_1 = require("./pages/Loads");
const Drivers_1 = require("./pages/Drivers");
const Dispatchers_1 = require("./pages/Dispatchers");
const Customers_1 = require("./pages/Customers");
const Financials_1 = require("./pages/Financials");
const Fuel_1 = require("./pages/Fuel");
const Reports_1 = require("./pages/Reports");
const Settings_1 = require("./pages/Settings");
function ProtectedRoute({ children }) {
    const token = (0, authStore_1.useAuthStore)(s => s.token);
    if (!token)
        return <react_router_dom_1.Navigate to="/login" replace/>;
    return <>{children}</>;
}
function App() {
    const token = (0, authStore_1.useAuthStore)(s => s.token);
    return (<react_router_dom_1.Routes>
      <react_router_dom_1.Route path="/login" element={token ? <react_router_dom_1.Navigate to="/" replace/> : <Login_1.default />}/>
      <react_router_dom_1.Route path="/*" element={<ProtectedRoute>
            <AppLayout_1.default>
              <react_router_dom_1.Routes>
                <react_router_dom_1.Route path="/" element={<Overview_1.default />}/>
                <react_router_dom_1.Route path="/loads" element={<Loads_1.default />}/>
                <react_router_dom_1.Route path="/drivers" element={<Drivers_1.default />}/>
                <react_router_dom_1.Route path="/dispatchers" element={<Dispatchers_1.default />}/>
                <react_router_dom_1.Route path="/customers" element={<Customers_1.default />}/>
                <react_router_dom_1.Route path="/financials" element={<Financials_1.default />}/>
                <react_router_dom_1.Route path="/fuel" element={<Fuel_1.default />}/>
                <react_router_dom_1.Route path="/reports" element={<Reports_1.default />}/>
                <react_router_dom_1.Route path="/settings" element={<Settings_1.default />}/>
                <react_router_dom_1.Route path="*" element={<react_router_dom_1.Navigate to="/" replace/>}/>
              </react_router_dom_1.Routes>
            </AppLayout_1.default>
          </ProtectedRoute>}/>
    </react_router_dom_1.Routes>);
}
//# sourceMappingURL=App.js.map