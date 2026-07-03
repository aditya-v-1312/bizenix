export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-7xl font-black text-purple-500">404</h1>

        <h2 className="mt-4 text-3xl font-bold">Page Not Found</h2>

        <p className="mt-4 text-zinc-400">
          Looks like this page doesn't exist.
        </p>
      </div>
    </main>
  );
}
