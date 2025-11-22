import React from "react";

export default function DishCard({ dish, onToggle }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow mb-4">
      <img
        src={dish.imageUrl}
        alt={dish.dishName}
        className="w-24 h-24 object-cover rounded-lg"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{dish.dishName}</h3>
        <p className={`text-sm font-medium ${
          dish.isPublished ? "text-green-600" : "text-red-600"
        }`}>
          {dish.isPublished ? "Published" : "Unpublished"}
        </p>
      </div>
      <button
        onClick={() => onToggle(dish.dishId)}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          dish.isPublished
            ? "bg-red-500 hover:bg-red-600 text-white"
            : "bg-green-500 hover:bg-green-600 text-white"
        }`}
      >
        {dish.isPublished ? "Unpublish" : "Publish"}
      </button>
    </div>
  );
}
