import { LANGUAGE_CONFIG } from "../data/problems";

export const getDifficultyBadgeClass = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case "easy":
      return "badge-success";
    case "medium":
      return "badge-warning";
    case "hard":
      return "badge-error";
    default:
      return "badge-ghost";
  }
};

export const formatLanguageName = (language, fallback = "Unknown") => {
  if (!language) return fallback;
  const key = language.toLowerCase();
  if (LANGUAGE_CONFIG[key]) return LANGUAGE_CONFIG[key].name;
  return language.charAt(0).toUpperCase() + language.slice(1);
};
