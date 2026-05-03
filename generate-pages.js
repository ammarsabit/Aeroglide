const fs = require('fs');
const path = require('path');

const pages = {
  admin: [
    'users',
    'branches',
    'rentals',
    'payments',
    'reports',
    'logs',
    'settings'
  ],
  manager: [
    'fleet',
    'team',
    'reservations',
    'revenue',
    'analytics',
    'reports',
    'settings'
  ],
  clerk: [
    'reservations',
    'rentals',
    'customers',
    'inspections',
    'reports'
  ],
  technician: [
    'maintenance',
    'vehicles',
    'damage-reports',
    'inspections',
    'completed'
  ]
};

const getTemplate = (title) => `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ${title.replace(/[^a-zA-Z0-9]/g, '')}Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight capitalize">${title.replace(/-/g, ' ')}</h1>
        <p className="text-muted-foreground">Manage ${title.replace(/-/g, ' ')}</p>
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
`;

for (const [role, routes] of Object.entries(pages)) {
  for (const route of routes) {
    const dir = path.join(__dirname, 'app', role, route);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const file = path.join(dir, 'page.tsx');
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, getTemplate(route));
      console.log(`Created ${file}`);
    } else {
      console.log(`Skipped ${file} (already exists)`);
    }
  }
}
