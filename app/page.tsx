export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-purple-500 mb-4">
        KUROHANA OFFICIAL STORE
      </h1>

      <p className="text-center text-gray-300 mb-8">
        Mobile Legends • PUBG Mobile • Free Fire
      </p>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <button className="bg-purple-600 p-4 rounded-xl">
          MLBB
        </button>

        <button className="bg-blue-600 p-4 rounded-xl">
          PUBG
        </button>

        <button className="bg-red-600 p-4 rounded-xl">
          Free Fire
        </button>

        <button className="bg-green-600 p-4 rounded-xl">
          Coming Soon
        </button>
      </div>
    </main>
  );
}

