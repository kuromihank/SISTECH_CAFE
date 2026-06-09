export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-6xl font-bold text-pink-500 mb-4">
        SISTECH CAFE
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Local Coffee brewed by Extraordinary Women in Indonesia
      </p>
      <button className="px-8 py-3 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600 transition">
        See our Menu
      </button>
    </section>
  );
}