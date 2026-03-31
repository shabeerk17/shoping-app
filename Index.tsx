import { createContext, useContext, useState, ReactNode } from "react";

export interface Review {
  id: string;
  productId: number;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  helpful: number;
}

interface ReviewsContextType {
  reviews: Review[];
  addReview: (review: Omit<Review, "id" | "date">) => void;
  getProductReviews: (productId: number) => Review[];
  markHelpful: (reviewId: string) => void;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

// Sample reviews
const SAMPLE_REVIEWS: Review[] = [
  {
    id: "1",
    productId: 1,
    author: "Sarah Johnson",
    rating: 5,
    title: "Excellent quality!",
    content:
      "This wallet is absolutely fantastic. The leather is premium quality and the craftsmanship is impeccable. Worth every penny!",
    date: "2024-01-15",
    helpful: 24,
  },
  {
    id: "2",
    productId: 1,
    author: "Michael Chen",
    rating: 4,
    title: "Great product, minor issues",
    content:
      "Very nice wallet with beautiful design. Only minor issue is that it takes a while to break in, but once it does, it's perfect.",
    date: "2024-01-10",
    helpful: 12,
  },
  {
    id: "3",
    productId: 2,
    author: "Emma Davis",
    rating: 5,
    title: "Perfect watch!",
    content:
      "This watch is absolutely stunning. Keeps perfect time and feels incredibly premium. The customer service was also excellent.",
    date: "2024-01-12",
    helpful: 31,
  },
];

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(SAMPLE_REVIEWS);

  const addReview = (review: Omit<Review, "id" | "date">) => {
    const newReview: Review = {
      ...review,
      id: Math.random().toString(),
      date: new Date().toISOString().split("T")[0],
      helpful: 0,
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const getProductReviews = (productId: number) => {
    return reviews.filter((r) => r.productId === productId);
  };

  const markHelpful = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
      )
    );
  };

  return (
    <ReviewsContext.Provider
      value={{
        reviews,
        addReview,
        getProductReviews,
        markHelpful,
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (context === undefined) {
    throw new Error("useReviews must be used within a ReviewsProvider");
  }
  return context;
}
