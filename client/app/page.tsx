async function getEvents() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const events = await getEvents();

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold mb-8">Upcoming events</h1>

      {events.length === 0 ? (
        <p className="text-gray-500">
          No events yet — add one via the API, or seed the database.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {events.map((event: any) => (
            <a
              key={event.id}
              href={`/events/${event.id}`}
              className="block border border-gray-200 rounded-lg p-5 hover:border-accent transition-colors"
            >
              <h2 className="text-lg font-medium">{event.title}</h2>
              <p className="text-sm text-gray-500">{event.venue?.name}</p>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}
