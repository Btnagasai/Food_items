import { useEffect, useState } from "react";
import { pb } from "./API/api";

function FoodItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const data = await pb.collection("breakfast").getFullList({
          filter: "Available = true",
          sort: "-created",
        });

        console.log("PB DATA:", data);
        setItems(data);
      } catch (err) {
        console.error("Failed to load menu", err);
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => {
        const imageUrl = item.image
          ? pb.files.getUrl(item, item.image)
          : "/placeholder-food.jpg";

        return (
          <div key={item.id} className="bg-white p-4 rounded shadow">
            <img
              src={imageUrl}
              alt={item.Item_name}
              className="w-full h-48 object-cover rounded"
            />
            <h3 className="font-bold mt-2">{item.Item_name}</h3>
            <p className="text-green-600">₹{item.Price}</p>
          </div>
        );
      })}
    </div>
  );
}

export default FoodItems;