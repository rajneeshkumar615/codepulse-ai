export default function Topbar() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-5">
      <div>
        <h2 className="text-2xl font-semibold">
          Dashboard
        </h2>

        <p className="text-gray-500">
          Repository Intelligence Platform
        </p>
      </div>

      <button className="rounded-lg bg-black px-5 py-2 text-white">
        Import Repository
      </button>
    </header>
  );
}