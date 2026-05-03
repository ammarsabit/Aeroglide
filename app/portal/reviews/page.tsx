import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from '@/components/ui/empty'
import { Star } from 'lucide-react'

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Reviews</h1>
        <p className="text-muted-foreground mt-1">
          View and manage your rental reviews
        </p>
      </div>

      <Card className="bg-card/50 border-border/50">
        <CardContent className="py-16">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Star className="h-6 w-6" />
              </EmptyMedia>
              <EmptyTitle>No reviews yet</EmptyTitle>
              <EmptyDescription>
                After completing a rental, you can leave a review to help others
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    </div>
  )
}
