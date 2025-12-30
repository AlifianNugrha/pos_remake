"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Star, ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react"

const feedbackStats = {
  totalReviews: 234,
  averageRating: 4.6,
  ratings: [
    { stars: 5, count: 145, percentage: 62 },
    { stars: 4, count: 58, percentage: 25 },
    { stars: 3, count: 18, percentage: 8 },
    { stars: 2, count: 8, percentage: 3 },
    { stars: 1, count: 5, percentage: 2 },
  ],
}

const recentFeedback = [
  {
    id: 1,
    customer: "Ahmad Wijaya",
    rating: 5,
    date: "2024-01-15",
    comment: "Makanan enak, pelayanan ramah. Pasti datang lagi!",
    sentiment: "positive",
  },
  {
    id: 2,
    customer: "Siti Nurhaliza",
    rating: 4,
    date: "2024-01-15",
    comment: "Overall bagus, tapi agak lama nunggu pesanan.",
    sentiment: "neutral",
  },
  {
    id: 3,
    customer: "Budi Santoso",
    rating: 5,
    date: "2024-01-14",
    comment: "Nasi gorengnya the best! Porsi juga banyak.",
    sentiment: "positive",
  },
  {
    id: 4,
    customer: "Dewi Lestari",
    rating: 3,
    date: "2024-01-14",
    comment: "Rasa standar, harga agak mahal untuk porsinya.",
    sentiment: "neutral",
  },
]

export default function FeedbackPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Feedback Pelanggan</h1>
        <p className="text-muted-foreground">Review dan rating dari customer</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feedbackStats.totalReviews}</div>
            <p className="text-xs text-emerald-600 font-medium">+12 review baru</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center gap-2">
              {feedbackStats.averageRating}
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(feedbackStats.averageRating)
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Dari {feedbackStats.totalReviews} reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Positive</CardTitle>
            <ThumbsUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">87%</div>
            <p className="text-xs text-muted-foreground">Rating 4-5 bintang</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95%</div>
            <p className="text-xs text-muted-foreground">Feedback dibalas</p>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Distribusi Rating</CardTitle>
          <CardDescription>Breakdown rating dari customer</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feedbackStats.ratings.map((rating) => (
              <div key={rating.stars} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium w-12">{rating.stars} star</span>
                    <div className="flex">
                      {[...Array(rating.stars)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                  </div>
                  <span className="text-muted-foreground">{rating.count} reviews</span>
                </div>
                <Progress value={rating.percentage} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>Feedback Terbaru</CardTitle>
          <CardDescription>Review terbaru dari pelanggan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentFeedback.map((feedback) => (
              <div key={feedback.id} className="flex gap-4 p-4 rounded-lg border">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="font-semibold text-primary">{feedback.customer.charAt(0)}</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{feedback.customer}</h4>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[...Array(feedback.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{feedback.date}</span>
                      </div>
                    </div>
                    <Badge
                      variant={
                        feedback.sentiment === "positive"
                          ? "default"
                          : feedback.sentiment === "neutral"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {feedback.sentiment === "positive" ? (
                        <ThumbsUp className="h-3 w-3 mr-1" />
                      ) : (
                        <ThumbsDown className="h-3 w-3 mr-1" />
                      )}
                      {feedback.sentiment}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{feedback.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
