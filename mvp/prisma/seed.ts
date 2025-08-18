import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const educator = await prisma.user.create({
    data: {
      fullName: "Alice Educator",
      role: "EDUCATOR",
      expertise: "Math",
    },
  })

  const student = await prisma.user.create({
    data: {
      fullName: "Bob Student",
      role: "STUDENT",
    },
  })

  // 👉 Seed a project linked to the educator
  const project = await prisma.project.create({
    data: {
      title: "Algebra Tutoring App",
      requirement: "Build an app to help students practice algebra.",
      description: "An interactive platform where students can solve algebra problems and get instant feedback.",
      educatorId: educator.id,
    },
  })

  console.log({ educator, student, project })
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
