import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, Share2, Bookmark } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button-variants";

// Mock article data - in real app this would come from API/database
const articlesData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Understanding Your Dog's Body Language",
    category: "Behavior",
    readTime: "5 min",
    image: "🐕",
    author: "Dr. Emily Parker",
    publishDate: "March 15, 2024",
    content: [
      {
        type: "intro",
        text: "Dogs communicate primarily through body language. Understanding these signals can strengthen your bond and help you respond appropriately to your pet's needs.",
      },
      {
        type: "heading",
        text: "Tail Position and Movement",
      },
      {
        type: "paragraph",
        text: "A dog's tail is one of their most expressive features. A high, wagging tail typically indicates excitement and confidence, while a low or tucked tail suggests fear or submission. The speed of wagging also matters - slow wags might indicate uncertainty, while fast wags show enthusiasm.",
      },
      {
        type: "heading",
        text: "Ear Positions",
      },
      {
        type: "paragraph",
        text: "Ears held forward show interest and alertness. Ears pinned back against the head can indicate fear, submission, or anxiety. Relaxed ears in a natural position suggest a calm, comfortable dog.",
      },
      {
        type: "heading",
        text: "Eye Contact and Expression",
      },
      {
        type: "paragraph",
        text: "Direct, hard stares can be confrontational, while soft eyes with relaxed facial muscles indicate comfort. 'Whale eye' (showing whites of eyes) often signals stress or discomfort.",
      },
      {
        type: "heading",
        text: "Body Posture",
      },
      {
        type: "paragraph",
        text: "A relaxed dog has loose, wiggly body language. A stiff, tense body suggests alertness or potential aggression. Play bows (front end down, rear up) are invitations to play.",
      },
      {
        type: "callout",
        text: "Pro tip: Always look at the whole dog, not just one signal. Context matters in understanding what your dog is trying to communicate.",
      },
    ],
  },
  "2": {
    id: "2",
    title: "Complete Guide to Cat Nutrition",
    category: "Nutrition",
    readTime: "8 min",
    image: "🐱",
    author: "Dr. Sarah Mitchell",
    publishDate: "March 10, 2024",
    content: [
      {
        type: "intro",
        text: "Proper nutrition is fundamental to your cat's health and longevity. This comprehensive guide covers everything you need to know about feeding your feline friend.",
      },
      {
        type: "heading",
        text: "Cats are Obligate Carnivores",
      },
      {
        type: "paragraph",
        text: "Unlike dogs, cats require nutrients found only in animal tissue. They need high-quality protein sources like chicken, fish, and beef. Taurine, an essential amino acid, must be included in their diet.",
      },
      {
        type: "heading",
        text: "Wet Food vs Dry Food",
      },
      {
        type: "paragraph",
        text: "Wet food provides hydration and is closer to a cat's natural diet. Dry food is convenient and helps maintain dental health. Many veterinarians recommend a combination of both.",
      },
      {
        type: "heading",
        text: "Portion Control",
      },
      {
        type: "paragraph",
        text: "Overfeeding is a common problem leading to obesity. Follow feeding guidelines based on your cat's age, weight, and activity level. Adjust portions if your cat gains or loses weight.",
      },
      {
        type: "callout",
        text: "Always provide fresh water. Cats have a low thirst drive, so multiple water bowls and fountains can encourage drinking.",
      },
    ],
  },
  "3": {
    id: "3",
    title: "Puppy Training Essentials",
    category: "Training",
    readTime: "10 min",
    image: "🎓",
    author: "Mark Johnson, Certified Dog Trainer",
    publishDate: "March 5, 2024",
    content: [
      {
        type: "intro",
        text: "The first few months with your puppy set the foundation for a lifetime of good behavior. Here are essential training tips every new puppy owner needs.",
      },
      {
        type: "heading",
        text: "Start Early, Be Consistent",
      },
      {
        type: "paragraph",
        text: "Begin training the day your puppy comes home. Consistency is key - everyone in the household should use the same commands and rules.",
      },
      {
        type: "heading",
        text: "Positive Reinforcement",
      },
      {
        type: "paragraph",
        text: "Reward good behavior immediately with treats, praise, or play. This creates positive associations and encourages repetition of desired behaviors.",
      },
      {
        type: "heading",
        text: "Basic Commands",
      },
      {
        type: "paragraph",
        text: "Focus on 'sit', 'stay', 'come', 'down', and 'leave it'. Master one command before moving to the next. Keep training sessions short (5-10 minutes) and fun.",
      },
      {
        type: "heading",
        text: "Socialization",
      },
      {
        type: "paragraph",
        text: "Expose your puppy to different people, dogs, environments, and experiences. The critical socialization period is between 3-14 weeks. Ensure all experiences are positive.",
      },
      {
        type: "callout",
        text: "House training takes time and patience. Take your puppy out frequently, especially after meals, naps, and play. Celebrate successes!",
      },
    ],
  },
  "4": {
    id: "4",
    title: "Common Health Issues in Senior Dogs",
    category: "Health",
    readTime: "7 min",
    image: "🏥",
    author: "Dr. Robert Chen, DVM",
    publishDate: "February 28, 2024",
    content: [
      {
        type: "intro",
        text: "As dogs age, they become susceptible to various health conditions. Early recognition and management can significantly improve their quality of life.",
      },
      {
        type: "heading",
        text: "Arthritis and Joint Problems",
      },
      {
        type: "paragraph",
        text: "Osteoarthritis affects many senior dogs. Signs include stiffness, reluctance to jump or climb stairs, and decreased activity. Weight management, supplements, and medications can help manage pain.",
      },
      {
        type: "heading",
        text: "Dental Disease",
      },
      {
        type: "paragraph",
        text: "Periodontal disease is common in older dogs. Regular dental cleanings, tooth brushing, and dental chews can prevent serious complications affecting the heart, liver, and kidneys.",
      },
      {
        type: "heading",
        text: "Cognitive Decline",
      },
      {
        type: "paragraph",
        text: "Canine cognitive dysfunction (dog dementia) causes disorientation, changes in sleep patterns, and altered interactions. Mental stimulation and specific diets can help slow progression.",
      },
      {
        type: "callout",
        text: "Senior dogs need more frequent vet visits - at least twice yearly. Early detection of health issues leads to better outcomes.",
      },
    ],
  },
};

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const article = id ? articlesData[id] : null;

  if (!article) {
    return (
      <AppLayout showBottomNav={false}>
        <div className="min-h-screen px-gutter py-6 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Article not found</h1>
            <Button onClick={() => navigate("/learn")}>Back to Learn</Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.content[0].text,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback - copy link
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <AppLayout showBottomNav={false}>
      <div className="min-h-screen">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-surface border-b border-divider px-gutter py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/learn")}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full h-48 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 flex items-center justify-center text-7xl border-b border-divider">
          {article.image}
        </div>

        {/* Article Content */}
        <div className="px-gutter py-6 space-y-6 max-w-2xl mx-auto">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="px-3 py-1 rounded-pill bg-accent/10 text-accent font-medium">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {article.readTime}
            </span>
            <span>•</span>
            <span>{article.publishDate}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold leading-tight">{article.title}</h1>

          {/* Author */}
          <div className="flex items-center gap-3 pb-6 border-b border-divider">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-xl">
              👨‍⚕️
            </div>
            <div>
              <p className="font-semibold">{article.author}</p>
              <p className="text-sm text-muted">Pet Health Expert</p>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-sm max-w-none space-y-4">
            {article.content.map((block: any, index: number) => {
              if (block.type === "intro") {
                return (
                  <p key={index} className="text-lg text-text-body leading-relaxed font-medium">
                    {block.text}
                  </p>
                );
              }
              if (block.type === "heading") {
                return (
                  <h2 key={index} className="text-xl font-bold mt-6 mb-3">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "paragraph") {
                return (
                  <p key={index} className="text-base text-text-body leading-relaxed">
                    {block.text}
                  </p>
                );
              }
              if (block.type === "callout") {
                return (
                  <div
                    key={index}
                    className="p-4 rounded-input bg-accent/5 border-l-4 border-accent my-6"
                  >
                    <p className="text-sm font-medium text-text-body">{block.text}</p>
                  </div>
                );
              }
              return null;
            })}
          </div>

          {/* Back Button */}
          <div className="pt-6 border-t border-divider">
            <Button variant="secondary" onClick={() => navigate("/learn")} className="w-full">
              Back to all articles
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
