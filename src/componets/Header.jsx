import { Bell } from "lucide-react";

export default function Header() {
  const requestNotificationPermission = async () => {
    // Check if the browser supports notifications
    if (!("Notification" in window)) {
      console.log("This browser does not support notifications.");
      return;
    }

    // Check current permission state
    console.log("Current permission:", Notification.permission);

    if (Notification.permission === "granted") {
      console.log("Permission already granted ✅");
      return;
    }

    if (Notification.permission === "denied") {
      console.log("Permission previously denied ❌");
      return;
    }

    // Ask for permission
    const permission = await Notification.requestPermission();
    console.log("User selected:", permission);

    if (permission === "granted") {
      // Send a test notification
      new Notification("Notifications enabled!", {
        body: "You’ll now receive updates.",
      });
    }
  };

  return (
    <div>
      <div>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 sm:p-3 bg-orange-500 rounded-xl">
                <Bell className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className=" sm:text-3xl font-bold text-gray-800">
                  Ordinals Price Alerts
                </h1>
                <p className="text-xs sm:text-xl text-gray-600">
                  Get notified when prices hit your targets
                </p>
              </div>
            </div>
            <button
              onClick={requestNotificationPermission}
              className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors text-xs sm:text-sm font-medium">
              Enable Notifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
