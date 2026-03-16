import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Ready to build</h1>
        <p className="mt-2 text-muted-foreground">
          Describe what you want and the agent will generate your site.
        </p>
      </div>
    </main>
  )
}
