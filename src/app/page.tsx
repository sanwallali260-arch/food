// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-orange-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-orange-900 mb-4">
        Taste the Flavor
      </h1>

      {/* Subtext */}
      <p className="text-lg text-orange-700 mb-6 text-center max-w-xl">
        Enjoy freshly prepared meals made with love and the finest ingredients.
        A perfect dining experience awaits you.
      </p>

      {/* Picture */}
      <img
        src="/food.jpg"
        alt="Delicious Dish"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
