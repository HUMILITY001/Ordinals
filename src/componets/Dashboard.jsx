import Collections from "./Collections";
import ActiveAlerts from "./ActiveAlerts";
import Notifications from "./Notifications";
import { GlobalProvider } from "../lib/ContextAPI";
export default function Dashboard() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <GlobalProvider>
        <Collections />
        <div className="space-y-6">
          <ActiveAlerts />
          <Notifications />
        </div>
      </GlobalProvider>
    </div>
  );
}
