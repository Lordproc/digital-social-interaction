import Card from "./components/Card";
import { patterns } from "./data/patterns";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            Digital Social Interaction
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            A catalog of interface patterns that create social presence in digital spaces
          </p>
        </header>
        
        <div className="masonry-grid columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          {patterns.map((pattern) => (
            <Card
              key={pattern.id}
              title={pattern.title}
              description={pattern.description}
              imageUrl={pattern.imageUrl}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
