import { Trash2 } from "lucide-react";
import { useState } from "react";
import { useGlobal } from "../lib/ContextAPI";
export default function CollectionList({ col }) {
  const { id, imageBlur, name, priceFloor } = col;
  const { setCollectionList } = useGlobal();

  function handleAlert() {
    setCollectionList((items) => [
      ...items,
      {
        id: col.id,
        name: col.name,
        currentFP: parseFloat(priceFloor),
      },
    ]);
  }
  return (
    <div
      onClick={handleAlert}
      className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <div className="font-semibold text-gray-800">{name}</div>
          <div className="text-xs text-gray-500">
            Updated {Math.floor((Date.now() - col.lastChecked) / 1000)}s ago
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-lg font-bold text-orange-600">
              {priceFloor} BTC
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

