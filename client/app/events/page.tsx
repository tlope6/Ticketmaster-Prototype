async function getEvent(id: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const event = await getEvent(params.id);

  if (!event) {
    return <main className="max-w-3xl mx-auto px-6 py-12">Event not found.</main>;
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold">{event.title}</h1>
      <p className="text-gray-500 mt-1">{event.venue?.name}</p>
      <p className="mt-6">{event.description}</p>

      <a
        href={`/events/${params.id}/queue`}
        className="inline-block mt-8 bg-accent text-white px-6 py-3 rounded-md font-medium"
      >
        Get tickets
      </a>
    </main>
  );
}
