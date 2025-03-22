
import React from "react";

// Update the type to accept any string value
export type CategoryType = "dill" | "spicy" | "sweet" | "specialty" | string;

interface CategoryBadgeProps {
  category: CategoryType;
}

const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => {
  const getCategoryStyles = (category: CategoryType) => {
    switch (category) {
      case "dill":
        return "bg-pickle-100 text-pickle-700 border-pickle-200";
      case "spicy":
        return "bg-red-50 text-red-700 border-red-100";
      case "sweet":
        return "bg-yellow-50 text-yellow-700 border-yellow-100";
      case "specialty":
        return "bg-purple-50 text-purple-700 border-purple-100";
      default:
        return "bg-gray-50 text-gray-700 border-gray-100";
    }
  };

  const getCategoryLabel = (category: CategoryType) => {
    switch (category) {
      case "dill":
        return "Dill";
      case "spicy":
        return "Spicy";
      case "sweet":
        return "Sweet";
      case "specialty":
        return "Specialty";
      default:
        return category;
    }
  };

  return (
    <span
      className={`${getCategoryStyles(
        category
      )} inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border`}
    >
      {getCategoryLabel(category)}
    </span>
  );
};

export default CategoryBadge;
