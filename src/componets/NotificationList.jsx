import { Bell, Trash2 } from "lucide-react";
import { sendConditionalNotification } from "./sendConditionalNotification ";
export default function NotificationList({ notif, setNewNotification }) {
  const {
    id,
    collectionId,
    condition,
    currentPrice,
    targetFP,
    collectionName,
  } = notif;

  sendConditionalNotification(notif);
  const deleteNotif = (id) => {
    console.log(id);
    setNewNotification((prev) =>
      prev.filter((c) => c.collectionId !== collectionId)
    );
  };
  return (
    <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 flex items-center justify-between">
      <div className="flex items-start gap-2">
        <Bell className="w-4 h-4 text-amber-600 mt-1 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800">
            {collectionName} 
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Target: {targetFP} BTC | Current: {currentPrice} BTC
          </p>
          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
        </div>
      </div>
      <button
        onClick={() => deleteNotif(collectionId)}
        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
        title="Delete collection">
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
