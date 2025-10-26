import { Trash2 } from "lucide-react";
// import { useGlobal } from "../lib/ContextAPI";
export default function AlertsLists({ col, deleteCollection }) {
  return (
    <div className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <div className="font-semibold text-gray-800">{col.name}</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-lg font-bold text-orange-600">
              {col.currentFP} BTC
            </div>
          </div>
          <button
            onClick={() => deleteCollection(col.id)}
            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
            title="Delete collection">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
