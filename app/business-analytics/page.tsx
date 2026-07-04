interface PageProps {
  title: string;
}

function ComingSoonPage({ title }: PageProps) {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold">{title}</h1>

        <p className="mt-4 text-zinc-400 text-lg">
          This page is currently under development.
        </p>
      </div>
    </main>
  );
}

export default function Page() {
  return <ComingSoonPage title="business-analytics" />;
}
