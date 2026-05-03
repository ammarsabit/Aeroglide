import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function paymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight capitalize">payments</h1>
        <p className="text-muted-foreground">Manage payments</p>
      </div>
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>We are currently building this feature.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Please check back later for updates.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
