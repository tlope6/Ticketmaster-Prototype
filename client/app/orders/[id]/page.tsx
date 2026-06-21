export default function OrderConfirmationPage({ params }: { params: { id: string } }) {
  return (
    <main className="max-w-md mx-auto px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold mb-4">You're going! 🎟️</h1>
      <p className="text-gray-500">Order #{params.id}</p>
    </main>
  );
}
