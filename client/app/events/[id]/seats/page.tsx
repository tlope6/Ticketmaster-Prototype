'use client';

import { useEffect, useState } from 'react';

export default function SeatsPage({ params }: { params: { id: string } }) {
  const [seats, setSeats] = useState<any[]>([]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    fetch(`${apiUrl}/api/seats/${params.id}/seats`)
      .then((res) => res.json())
      .then(setSeats)
      .catch(() => setSeats([]));
  }, [params.id]);

  async function handleSelect(seatId: string) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${apiUrl}/api/seats/${seatId}/hold`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventId: params.id, userId: 'demo-user' }),
    });
    if (res.status === 409) {
      alert('That seat was just taken — pick another.');
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold mb-6">Select your seats</h1>

      {seats.length === 0 ? (
        <p className="text-gray-500">No seats loaded yet — seed the database to test this.</p>
      ) : (
        <div className="grid grid-cols-8 gap-2">
          {seats.map((seat) => (
            <button
              key={seat.id}
              onClick={() => handleSelect(seat.id)}
              disabled={seat.status !== 'AVAILABLE'}
              className={`text-xs py-2 rounded ${
                seat.status === 'AVAILABLE'
                  ? 'bg-white border border-gray-300 hover:border-accent'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {seat.row}
              {seat.number}
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
