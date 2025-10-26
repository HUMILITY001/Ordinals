import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import CollectionList from "./CollectionList";
import { main } from "../lib/api";
const itemsCollections = {
  name: "",
  currentFP: "",
};
export default function Collections() {
  const [showAddCollection, setShowAddCollection] = useState(false);
  const [newCollection, setNewCollection] = useState(itemsCollections);

  const [collections, setCollections] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
  async function fetchData() {
    try {
      const data = await main();
      console.log("🔁 Fetching data at:", new Date().toLocaleTimeString());
      setCollections(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  fetchData(); 

  const interval = setInterval(fetchData, 10000); 
  return () => clearInterval(interval);
}, []);


  if (loading) return <p className="text-gray-500 bg-white rounded-2xl shadow-lg py-15  text-center">Loading...</p>;
  if (error) return <p className="text-red-500 bg-white rounded-2xl shadow-lg py-15  text-center">Failed to load data.</p>;


  const addCollection = () => {
    if (!newCollection.name || !newCollection.currentFP) return;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm md:text-xl font-bold text-gray-800">
          Live Floor Prices
        </h2>
      </div>

      {showAddCollection && (
        <div className="mb-4 p-4 bg-blue-50 text-black rounded-xl border-2 border-blue-200">
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Collection Name"
              value={newCollection.name}
              onChange={(e) =>
                setNewCollection({ ...newCollection, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <div className="flex gap-2">
              <button
                onClick={addCollection}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
                Sort Out
              </button>
              <button
                onClick={() => setShowAddCollection(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className="space-y-3 max-h-56
      md:max-h-[85%] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {collections.map((items) => (
          <CollectionList col={items} key={items.id} />
        ))}
      </div>
    </div>
  );
}
