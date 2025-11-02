import { BookOpen, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { Chip } from "@/components/ui/chip";
import { useState } from "react";

const categories = ["All", "Health", "Training", "Nutrition", "Behavior"];

const articles = [
  {
    id: "1",
    title: "Understanding Your Dog's Body Language",
    category: "Behavior",
    readTime: "5 min",
    image: "🐕",
    excerpt: "Learn to interpret what your dog is trying to tell you...",
  },
  {
    id: "2",
    title: "Complete Guide to Cat Nutrition",
    category: "Nutrition",
    readTime: "8 min",
    image: "🐱",
    excerpt: "Everything you need to know about feeding your cat...",
  },
  {
    id: "3",
    title: "Puppy Training Essentials",
    category: "Training",
    readTime: "10 min",
    image: "🎓",
    excerpt: "Start your puppy's training journey on the right paw...",
  },
  {
    id: "4",
    title: "Common Health Issues in Senior Dogs",
    category: "Health",
    readTime: "7 min",
    image: "🏥",
    excerpt: "Recognizing and managing age-related health concerns...",
  },
];

export default function Learn() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <AppLayout>
      <div className="px-gutter py-6 space-y-section">
        <h1 className="text-2xl font-bold">Learn</h1>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-gutter px-gutter scrollbar-hide">
          {categories.map((category) => (
            <Chip
              key={category}
              selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Chip>
          ))}
        </div>

        {/* Featured Article */}
        <div className="rounded-card bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 p-6 border border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 rounded-pill bg-primary/20 text-primary text-xs font-semibold">
              Featured
            </span>
            <span className="flex items-center gap-1 text-xs text-muted">
              <Clock className="w-3 h-3" />
              12 min
            </span>
          </div>
          <h2 className="text-xl font-bold mb-2">
            The Ultimate Pet Care Guide for New Pet Parents
          </h2>
          <p className="text-sm text-muted mb-4">
            Everything you need to know to give your pet the best start in their
            new home, from nutrition to training and healthcare basics.
          </p>
          <button className="text-accent font-semibold text-sm">
            Read now →
          </button>
        </div>

        {/* Articles List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold">Recent articles</h2>
          {filteredArticles.map((article) => (
            <button
              key={article.id}
              onClick={() => navigate(`/learn/${article.id}`)}
              className="w-full flex gap-4 p-4 rounded-card bg-surface border border-border hover:border-accent transition-all text-left"
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-input bg-primary/10 flex items-center justify-center text-3xl">
                {article.image}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-accent">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-semibold text-base mb-1 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-muted line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
              <BookOpen className="w-5 h-5 text-text-inactive flex-shrink-0" />
            </button>
          ))}
        </div>

        {/* Spacer for bottom nav */}
        <div className="h-8" />
      </div>
    </AppLayout>
  );
}
