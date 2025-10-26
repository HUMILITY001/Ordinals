import { useEffect, useState } from "react";
import NotificationList from "./NotificationList";
import { useGlobal } from "../lib/ContextAPI";

export default function Notifications() {
  // ✅ Correct state declaration
  const [newNotification, setNewNotification] = useState([]);
  // const latestCollectionId = newNotification[0]?.id;

  // ✅ Get notifications from context
  const { notifications } = useGlobal();

  useEffect(() => {
    if (notifications?.length > 0) {
      setNewNotification(notifications);
      console.log("Updated notifications:", notifications);
    } else {
      setNewNotification([]);
    }
  }, [notifications]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Recent Notifications
      </h2>

      <div className="space-y-2 md:max-h-37 max-h-50 overflow-y-auto">
        {newNotification.length === 0 ? (
          <p className="text-center py-8 text-gray-500">No notifications yet</p>
        ) : (
          newNotification
            // .filter()
            .map((notif) => (
              <NotificationList
                notif={notif}
                key={notif.id}
                setNewNotification={setNewNotification}
              />
            ))
        )}
      </div>
    </div>
  );
}
