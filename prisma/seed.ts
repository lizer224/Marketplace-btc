import { prisma } from "../src/lib/prisma";

async function main() {
  const artisan = await prisma.user.create({
    data: {
      email: "marc.plombier@example.com",
      password: "changeme",
      name: "Marc Dubois",
      role: "PRESTATAIRE",
      services: {
        create: {
          metier: "Plombier",
          description: "Dépannage et installation sanitaire, intervention rapide.",
          tarif: 45,
        },
      },
    },
    include: { services: true },
  });

  const coach = await prisma.user.create({
    data: {
      email: "julie.coach@example.com",
      password: "changeme",
      name: "Julie Martin",
      role: "PRESTATAIRE",
      services: {
        create: {
          metier: "Coach sportif",
          description: "Coaching individuel à domicile, remise en forme.",
          tarif: 60,
        },
      },
    },
    include: { services: true },
  });

  const client = await prisma.user.create({
    data: {
      email: "sophie.client@example.com",
      password: "changeme",
      name: "Sophie Renard",
      role: "CLIENT",
    },
  });

  const booking = await prisma.booking.create({
    data: {
      clientId: client.id,
      providerId: artisan.id,
      serviceId: artisan.services[0].id,
      status: "TERMINEE",
      message: "Fuite d'eau sous l'évier de la cuisine.",
    },
  });

  await prisma.review.create({
    data: {
      bookingId: booking.id,
      authorId: client.id,
      rating: 5,
      comment: "Intervention rapide et efficace, je recommande !",
    },
  });

  await prisma.booking.create({
    data: {
      clientId: client.id,
      providerId: coach.id,
      serviceId: coach.services[0].id,
      status: "EN_ATTENTE",
      message: "Je souhaite démarrer un programme remise en forme.",
    },
  });

  console.log("Données de démonstration créées avec succès.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
