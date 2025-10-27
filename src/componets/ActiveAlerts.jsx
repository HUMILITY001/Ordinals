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
        <div className="mb-4 p-4 bg-orange-50 rounded-xl w-fit md:w-full mx-auto border-2  text-gray-600 border-orange-200">
          <div className="space-y-3">
            {lastAddedItem === null ? (
              <h1 className="text-red-400 text-sm">
                {" "}
                Select Ordinals from the floor price dashboard
              </h1>
            ) : (
              <h1>{lastAddedItem.name}</h1>
            )}

            <div className="flex gap-2 justify-between">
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
                className=" px-4 py-2 border w-[50%] md:w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
