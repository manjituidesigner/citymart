import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const cities = [
    { name: "Rohtak", slug: "rohtak", state: "Haryana", latitude: 28.8955, longitude: 76.6066, isPopular: true },
    { name: "Jaipur", slug: "jaipur", state: "Rajasthan", latitude: 26.9124, longitude: 75.7873, isPopular: true },
    { name: "Indore", slug: "indore", state: "Madhya Pradesh", latitude: 22.7196, longitude: 75.8577, isPopular: true },
    { name: "Meerut", slug: "meerut", state: "Uttar Pradesh", latitude: 28.9845, longitude: 77.7064, isPopular: true },
    { name: "Delhi NCR", slug: "delhi-ncr", state: "Delhi", latitude: 28.7041, longitude: 77.1025, isPopular: true },
    { name: "Chandigarh", slug: "chandigarh", state: "Punjab", latitude: 30.7333, longitude: 76.7794, isPopular: false },
    { name: "Ludhiana", slug: "ludhiana", state: "Punjab", latitude: 30.9010, longitude: 75.8573, isPopular: false },
    { name: "Ambala", slug: "ambala", state: "Haryana", latitude: 30.3752, longitude: 76.7821, isPopular: false },
    { name: "Hisar", slug: "hisar", state: "Haryana", latitude: 29.1492, longitude: 75.7217, isPopular: false },
    { name: "Panipat", slug: "panipat", state: "Haryana", latitude: 29.3909, longitude: 76.9635, isPopular: false },
    { name: "Agra", slug: "agra", state: "Uttar Pradesh", latitude: 27.1767, longitude: 78.0081, isPopular: false },
    { name: "Varanasi", slug: "varanasi", state: "Uttar Pradesh", latitude: 25.3176, longitude: 82.9739, isPopular: false },
  ];

  for (const city of cities) {
    const created = await prisma.city.upsert({
      where: { slug: city.slug },
      update: {},
      create: { ...city, country: "India", countryCode: "IN" },
    });

    // Seed sample areas for each city
    const areaNames = ["Main Market", "Railway Road", "Bus Stand Area", "Sector 1", "Civil Lines"];
    for (const areaName of areaNames) {
      await prisma.area.upsert({
        where: { id: `${city.slug}-${areaName.toLowerCase().replace(/ /g, "-")}` },
        update: {},
        create: {
          id: `${city.slug}-${areaName.toLowerCase().replace(/ /g, "-")}`,
          cityId: created.id,
          name: areaName,
          isActive: true,
        },
      });
    }
  }
  console.log("Seed complete!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
