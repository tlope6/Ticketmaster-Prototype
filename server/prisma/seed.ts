import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const venue = await prisma.venue.create({
    data: { name: 'Test Arena', address: '123 Main St' },
  });

  const event = await prisma.event.create({
    data: {
      title: 'Test Concert',
      description: 'A sample event for testing the seat map and queue.',
      date: new Date('2026-08-15T19:00:00Z'),
      imageUrl: '',
      venueId: venue.id,
    },
  });

  const section = await prisma.section.create({
    data: { name: 'Floor', price: 75.0, eventId: event.id },
  });

  const rows = ['A', 'B', 'C'];
  for (const row of rows) {
    for (let number = 1; number <= 8; number++) {
      await prisma.seat.create({
        data: { row, number, sectionId: section.id, eventId: event.id },
      });
    }
  }

  console.log('Seeded event:', event.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());