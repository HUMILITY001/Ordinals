import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import AlertsLists from "./AlertsLists";
import { useGlobal } from "../lib/ContextAPI";

export default function ActiveAlerts() {
  const [showAddForm, setShowAddForm] = useState(false);
  const {
    newAlert,
    setNewAlert,
    collectionList,
    setCollectionList,
    setNotifications,
  } = useGlobal();
  const [lastAddedItem, setLastAddedItem] = useState(null);

  const deleteCollection = (id) => {
    const collectionName = collectionList.find((c) => c.id === id)?.name;
    setCollectionList([]);
    setLastAddedItem(null);
  };

  useEffect(() => {
    if (collectionList.length > 0) {
      setLastAddedItem(collectionList[collectionList.length - 1]);
    }
  }, [collectionList]);
  return (
    <div className="bg-white max-h-[60%] rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800"> Alerts</h2>
        {showAddForm ? (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600  transition-colors">
            <X className="w-4 h-4" />
            Close
          </button>
        ) : (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600  transition-colors">
            <Plus className="w-4 h-4" />
            Add Alert
          </button>
        )}
      </div>

      {showAddForm && (
        <div className="mb-4 p-4 bg-orange-50 rounded-xl border-2 text-gray-600 border-orange-200">
          <div className="space-y-3">
            {lastAddedItem === null ? (
              <h1 className="text-red-400 text-sm">
                {" "}
                Select Ordinals from the floor price dashboard
              </h1>
            ) : (
              <h1>{lastAddedItem.name}</h1>
            )}

            <div className="flex gap-2">
              <input
                type="number"
                step="0.001"
                placeholder="Target FP (BTC)"
                value={newAlert.targetFP}
                onChange={(e) =>
                  setNewAlert((prev) => {
                    const updated = {
                      ...prev,
                      targetFP: e.target.value,
                    };
                    return updated;
                  })
                }
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <button
                disabled={lastAddedItem === null}
                className="border cursor-pointer rounded-lg px-3 md:px-10 hover:bg-orange-600 bg-orange-500 text-gray-50"
                onClick={() =>
                  setNotifications((prev) => {
                    const exists = prev.some(
                      (notif) => notif.collectionId === lastAddedItem.id
                    );

                    if (exists) {
                      console.log("Notification already exists, skipping...");
                      return prev; // Don't add duplicate
                    }
                    const updated = {
                      ...newAlert,
                      collectionName: lastAddedItem.name,
                      collectionId: lastAddedItem.id,
                      currentPrice: lastAddedItem.currentFP,
                      id: crypto.randomUUID(),
                      // time
                    };
                    console.log([...prev, updated]);
                    return [...prev, updated];
                  })
                }>
                Set Alert
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Listss */}
      <div className="space-y-2 max-h-30 md:max-h-50 ">
        {lastAddedItem ? (
          <AlertsLists
            deleteCollection={deleteCollection}
            key={lastAddedItem.id}
            col={lastAddedItem}
          />
        ) : (
          <div className="text-center py-4 text-gray-500">
            No collection added yet
          </div>
        )}
      </div>
    </div>
  );
}

{
  /* {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No alerts set. Create one to get started!</p>
          </div>
        ) : (
            // the collection is global collection data
          alerts.map((alert) => {
            const collection = collections.find(
              (c) => c.id === alert.collectionId
            );
            const isAtTarget =
              collection &&
              ((alert.condition === "below" &&
                collection.currentFP <= alert.targetFP) ||
                (alert.condition === "above" &&
                  collection.currentFP >= alert.targetFP));

            return (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border-2 ${
                  alert.triggered
                    ? "bg-green-50 border-green-300"
                    : isAtTarget
                    ? "bg-yellow-50 border-yellow-300"
                    : "bg-gray-50 border-gray-200"
                }`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">
                      {collection?.name}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      {alert.condition === "below" ? (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      )}
                      <span>
                        Alert when{" "}
                        {alert.condition === "below"
                          ? "at or below"
                          : "at or above"}{" "}
                        {alert.targetFP} BTC
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Current: {collection?.currentFP} BTC
                    </div>
                    {alert.triggered && (
                      <div className="mt-2">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-200 text-green-800 rounded text-xs font-semibold">
                          <CheckCircle className="w-3 h-3" />
                          TRIGGERED
                        </span>
                      </div>
                    )}
                    {!alert.triggered && isAtTarget && (
                      <div className="mt-2">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-200 text-yellow-800 rounded text-xs font-semibold">
                          <Bell className="w-3 h-3" />
                          AT TARGET
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {alert.triggered && (
                      <button
                        onClick={() => resetAlert(alert.id)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors text-xs"
                        title="Reset alert">
                        Reset
                      </button>
                    )}
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )} */
}
