import React, { useEffect, useState } from "react";
import { getDishes, toggleDish } from "./api";
import DishCard from "./components/DishCard";
import { io } from "socket.io-client";

export default function App() {
  const [dishes, setDishes] = useState([]);
  
  useEffect(() => {

    fetchDishes();

    const socket = io("http://localhost:5000");

    socket.on("dishUpdated", (updatedDish) => {
      setDishes((prev) =>
        prev.map((d) => (d.dishId === updatedDish.dishId ? updatedDish : d))
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchDishes = async () => {
    const res = await getDishes();
    setDishes(res.data);
  };

  const handleToggle = async (id) => {
    await toggleDish(id);
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Dishes Dashboard</h1>
      {dishes.map((dish) => (
        <DishCard key={dish.dishId} dish={dish} onToggle={handleToggle} />
      ))}
    </div>
  );
}
