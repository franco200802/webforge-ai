import { db } from "@/lib/db";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create a test user (normally handled by Clerk webhook)
  const user = await db.user.upsert({
    where: { email: "test@webforge.ai" },
    update: {},
    create: {
      clerkId: "user_test_123",
      email: "test@webforge.ai",
      name: "Test User",
      plan: "PRO",
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // Create a sample project
  const project = await db.project.create({
    data: {
      userId: user.id,
      businessName: "Café Buenos Aires",
      industry: "Gastronomía",
      description:
        "Cafetería de especialidad en el corazón de Palermo. Ofrecemos café de origen, pastelería artesanal y un espacio de coworking.",
      style: "moderno",
      colors: { primary: "#8B4513", secondary: "#D2691E", accent: "#F4A460" },
      services: ["Café de especialidad", "Pastelería artesanal", "Coworking", "Eventos privados"],
      contact: { phone: "+54 11 4567-8900", email: "hola@cafebuenosaires.com", address: "Thames 1234, Palermo, CABA" },
      socialMedia: { instagram: "https://instagram.com/cafebsas", facebook: "" },
      status: "DRAFT",
    },
  });

  console.log(`✅ Created project: ${project.businessName}`);
  console.log("🌱 Seeding complete!");
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
