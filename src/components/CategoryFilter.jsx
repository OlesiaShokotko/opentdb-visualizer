const CategoryFilter = ({
  allCategories,
  selectedCategory,
  onCategorySelect,
  categoryCounts,
}) => (
  <section className="mb-8 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      Filter by Categories ({allCategories.length - 1} unique)
    </h2>
    <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-1">
      {allCategories.map((category) => (
        <button
          key={category}
          onClick={() => onCategorySelect(category)}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ease-in-out shadow-sm
              ${
                selectedCategory === category
                  ? "bg-blue-600 text-white shadow-blue-400/50"
                  : "bg-gray-200 text-gray-700 hover:bg-blue-100 hover:text-blue-700"
              }`}
          aria-pressed={selectedCategory === category}
        >
          {category} (
          {category === "All"
            ? categoryCounts.total
            : categoryCounts.map.get(category)?.total || 0}
          )
        </button>
      ))}
    </div>
  </section>
);

export default CategoryFilter;
