import React, { useState, useEffect, useMemo, useCallback } from "react";
import CategoryFilter from "./components/CategoryFilter";
import ChartDisplay from "./components/ChartDisplay";

const COLORS = {
  primary: "#EF4444",
  secondary: "#3B82F6", 
  easy: "#10B981", 
  medium: "#FBBF24", 
  hard: "#DC2626", 
};

const decodeHtml = (html) => {
  if (typeof document === "undefined") return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

const TriviaVisualizationApp = () => {
  
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchQuestions = async (amount) => {
      setIsLoading(true);
      setError(null);
      const apiUrl = `https://opentdb.com/api.php?amount=${amount}&encode=url3986`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        const data = await response.json();

        if (data.response_code !== 0) {
          throw new Error(`API Error: Failed to load questions.`);
        }

        const decodedQuestions = data.results.map((q) => ({
          ...q,
          category: decodeHtml(decodeURIComponent(q.category)),
          question: decodeHtml(decodeURIComponent(q.question)),
          difficulty: decodeHtml(decodeURIComponent(q.difficulty)),
        }));

        setQuestions(decodedQuestions);
      } catch (e) {
        console.error("Fetch error:", e);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions(100);
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === "All") {
      return questions;
    }
    return questions.filter((q) => q.category === selectedCategory);
  }, [questions, selectedCategory]);

  const { allCategories, categoryData, difficultyData, categoryCountsMap } =
    useMemo(() => {
      const categorySet = new Set(questions.map((q) => q.category));
      const categories = ["All", ...Array.from(categorySet).sort()];
      const categoryCounts = filteredQuestions.reduce((acc, q) => {
        acc[q.category] = (acc[q.category] || 0) + 1;
        return acc;
      }, {});

      const catData = Object.keys(categoryCounts).map((cat) => ({
        name: cat,
        count: categoryCounts[cat],
      }));

      const difficultyOrder = ["easy", "medium", "hard"];
      const difficultyCounts = filteredQuestions.reduce((acc, q) => {
        const diff = q.difficulty.toLowerCase();
        acc[diff] = (acc[diff] || 0) + 1;
        return acc;
      }, {});

      const diffData = difficultyOrder
        .map((diff) => ({
          name: diff.charAt(0).toUpperCase() + diff.slice(1),
          count: difficultyCounts[diff] || 0,
          fill: COLORS[diff],
        }))
        .filter((d) => d.count > 0); 

      const categoryButtonMap = new Map();
      questions.forEach((q) => {
        const current = categoryButtonMap.get(q.category) || { total: 0 };
        current.total += 1;
        categoryButtonMap.set(q.category, current);
      });

      return {
        allCategories: categories,
        categoryData: catData,
        difficultyData: diffData,
        categoryCountsMap: {
          total: questions.length,
          map: categoryButtonMap,
        },
      };
    }, [questions, filteredQuestions]);

  const handleCategorySelect = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  const totalQuestions = filteredQuestions.length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
        <div className="text-xl font-semibold text-blue-600">
          Loading Trivia Data (100 questions)...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-red-100 p-4">
        <div className="text-xl font-semibold text-red-700">
          Error loading data: {error}
        </div>
        <div className="text-sm text-red-500 mt-2">
          Please check your network connection or API status.
        </div>
      </div>
    );
  }

  const QuestionSummary = () => (
    <p className="text-lg text-gray-600">
      Distribution of {totalQuestions} Questions (
      {selectedCategory === "All" ? "All Categories" : selectedCategory})
    </p>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4 sm:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
          Trivia Question Analyzer
        </h1>
        <QuestionSummary />
      </header>

      <CategoryFilter
        allCategories={allCategories}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
        categoryCounts={categoryCountsMap}
      />

      <ChartDisplay
        categoryData={categoryData}
        difficultyData={difficultyData}
      />
    </div>
  );
};

export default TriviaVisualizationApp;
