export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold">
          Hanif Shaikh
        </h1>

        <p className="mt-4 text-gray-400 text-xl">
          PHP Developer | Laravel Expert
        </p>

        <button className="mt-8 px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition">
          View Projects
        </button>
      </div>
    </main>
  );
}