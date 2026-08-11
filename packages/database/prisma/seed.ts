import {
  PrismaClient,
  Role,
  OrganizationStatus,
  UnitStatus,
  BarberStatus,
  AssignmentStatus,
  ServiceStatus,
  AppointmentStatus,
  PackageStatus,
  CustomerPackageStatus,
  PlanStatus,
  CustomerPlanStatus,
  FeedbackStatus,
  JobStatus,
  ApplicationStatus
} from "@prisma/client";
import { Decimal } from "@prisma/client/runtime/library";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // 1. Clean the database (Reverse Order of Foreign Keys to prevent relation issues)
  console.log("🧹 Cleaning existing data...");
  await prisma.careerApplication.deleteMany();
  await prisma.careerJob.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.customerPlan.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.customerPackage.deleteMany();
  await prisma.packageItem.deleteMany();
  await prisma.package.deleteMany();
  await prisma.service.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.barberAssignment.deleteMany();
  await prisma.barber.deleteMany();
  await prisma.unit.deleteMany();
  await prisma.user.deleteMany();
  await prisma.organization.deleteMany();
  console.log("✨ Database cleaned!");

  // 2. Create standard Organization
  console.log("🏢 Creating Organization...");
  const organization = await prisma.organization.create({
    data: {
      name: "BarberSync Elite",
      slug: "elitesync",
      description:
        "A barbearia definitiva para o homem moderno. Sincronizando técnica artesanal com engenharia moderna.",
      logoUrl:
        "https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg",
      status: OrganizationStatus.ACTIVE
    }
  });

  // 3. Create Users with different Roles
  console.log("👤 Creating Users (Admins, Employees, Customers)...");

  // Admin User
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@barbersync.com.br",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m", // "123456" bcrypt hash
      role: Role.ADMIN
    }
  });

  // Barber Users (Employees)
  const barberUser1 = await prisma.user.create({
    data: {
      email: "ricardo.fade@barbersync.com.br",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.EMPLOYEE
    }
  });
  const barberUser2 = await prisma.user.create({
    data: {
      email: "vitor.navalha@barbersync.com.br",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.EMPLOYEE
    }
  });
  const barberUser3 = await prisma.user.create({
    data: {
      email: "andre.estilo@barbersync.com.br",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.EMPLOYEE
    }
  });
  const barberUser4 = await prisma.user.create({
    data: {
      email: "sandro.tesoura@barbersync.com.br",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.EMPLOYEE
    }
  });

  // Customer Users
  const customerUser1 = await prisma.user.create({
    data: {
      email: "carlos@gmail.com",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.CUSTOMER
    }
  });
  const customerUser2 = await prisma.user.create({
    data: {
      email: "bruno@gmail.com",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.CUSTOMER
    }
  });
  const customerUser3 = await prisma.user.create({
    data: {
      email: "felipe@gmail.com",
      passwordHash:
        "$2b$10$p3m7XUWe6C/tV81tB3z8A.HreT0M/S49n3jL3o/9ZtFpGskq/7E5m",
      role: Role.CUSTOMER
    }
  });

  // 4. Create Units
  console.log("📍 Creating Units...");
  const unitCentro = await prisma.unit.create({
    data: {
      organizationId: organization.id,
      name: "Unidade Centro",
      description: "Nossa sede clássica no coração da cidade.",
      address: "Avenida Central",
      number: "1000",
      complement: "Andar Térreo",
      neighborhood: "Centro",
      city: "São Paulo",
      state: "SP",
      postalCode: "01000-000",
      latitude: -23.55052,
      longitude: -46.633308,
      phone: "(11) 3211-5555",
      openingHours: {
        monday: { start: "09:00", end: "20:00" },
        tuesday: { start: "09:00", end: "20:00" },
        wednesday: { start: "09:00", end: "20:00" },
        thursday: { start: "09:00", end: "21:00" },
        friday: { start: "09:00", end: "21:00" },
        saturday: { start: "09:00", end: "18:00" },
        sunday: null
      },
      status: UnitStatus.ACTIVE
    }
  });

  const unitShopping = await prisma.unit.create({
    data: {
      organizationId: organization.id,
      name: "Unidade Shopping",
      description: "Conveniência e estacionamento integrado.",
      address: "Rodovia das Nações",
      number: "4500",
      complement: "Loja 124B - Setor Laranja",
      neighborhood: "Jardim das Américas",
      city: "São Paulo",
      state: "SP",
      postalCode: "02000-000",
      latitude: -23.60012,
      longitude: -46.65023,
      phone: "(11) 3222-7777",
      openingHours: {
        monday: { start: "10:00", end: "22:00" },
        tuesday: { start: "10:00", end: "22:00" },
        wednesday: { start: "10:00", end: "22:00" },
        thursday: { start: "10:00", end: "22:00" },
        friday: { start: "10:00", end: "22:00" },
        saturday: { start: "10:00", end: "22:00" },
        sunday: { start: "14:00", end: "20:00" }
      },
      status: UnitStatus.ACTIVE
    }
  });

  // 5. Create Barbers
  console.log("💈 Creating Barbers...");
  const barber1 = await prisma.barber.create({
    data: {
      organizationId: organization.id,
      userId: barberUser1.id,
      name: "Ricardo 'Fade' Silva",
      bio: "Especialista em degradê contemporâneo, fade e pigmentação de barba.",
      avatarUrl:
        "https://images.pexels.com/photos/1450114/pexels-photo-1450114.jpeg",
      phone: "(11) 98888-1111",
      email: "ricardo.fade@barbersync.com.br",
      rating: 5.0,
      status: BarberStatus.ACTIVE
    }
  });

  const barber2 = await prisma.barber.create({
    data: {
      organizationId: organization.id,
      userId: barberUser2.id,
      name: "Vitor Navalha",
      bio: "Mestre em cortes clássicos executivos e barba de toalha quente na navalha tradicional.",
      avatarUrl:
        "https://images.pexels.com/photos/2061820/pexels-photo-2061820.jpeg",
      phone: "(11) 98888-2222",
      email: "vitor.navalha@barbersync.com.br",
      rating: 4.9,
      status: BarberStatus.ACTIVE
    }
  });

  const barber3 = await prisma.barber.create({
    data: {
      organizationId: organization.id,
      userId: barberUser3.id,
      name: "André Estilo",
      bio: "Visagista especializado em design de barba e harmonização capilar masculina.",
      avatarUrl:
        "https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg",
      phone: "(11) 98888-3333",
      email: "andre.estilo@barbersync.com.br",
      rating: 4.9,
      status: BarberStatus.ACTIVE
    }
  });

  const barber4 = await prisma.barber.create({
    data: {
      organizationId: organization.id,
      userId: barberUser4.id,
      name: "Sandro Tesoura",
      bio: "Cortes longos masculinos, penteados clássicos e texturizações avançadas de tesoura.",
      avatarUrl:
        "https://images.pexels.com/photos/2061812/pexels-photo-2061812.jpeg",
      phone: "(11) 98888-4444",
      email: "sandro.tesoura@barbersync.com.br",
      rating: 4.8,
      status: BarberStatus.ACTIVE
    }
  });

  // 6. Barber Assignments to Units (Historico)
  console.log("🔗 Binding Barbers to Units (Assignments)...");
  await prisma.barberAssignment.create({
    data: {
      barberId: barber1.id,
      unitId: unitCentro.id,
      startDate: new Date("2025-01-01"),
      status: AssignmentStatus.ACTIVE
    }
  });
  await prisma.barberAssignment.create({
    data: {
      barberId: barber2.id,
      unitId: unitCentro.id,
      startDate: new Date("2025-01-01"),
      status: AssignmentStatus.ACTIVE
    }
  });
  await prisma.barberAssignment.create({
    data: {
      barberId: barber3.id,
      unitId: unitShopping.id,
      startDate: new Date("2025-02-15"),
      status: AssignmentStatus.ACTIVE
    }
  });
  await prisma.barberAssignment.create({
    data: {
      barberId: barber4.id,
      unitId: unitShopping.id,
      startDate: new Date("2025-02-15"),
      status: AssignmentStatus.ACTIVE
    }
  });

  // 7. Create Customers
  console.log("👥 Creating Customers...");
  // Customers with linked Users
  const customer1 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      userId: customerUser1.id,
      name: "Carlos Oliveira",
      phone: "(11) 97777-1111"
    }
  });
  const customer2 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      userId: customerUser2.id,
      name: "Bruno Santos",
      phone: "(11) 97777-2222"
    }
  });
  const customer3 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      userId: customerUser3.id,
      name: "Felipe Mendes",
      phone: "(11) 97777-3333"
    }
  });

  // Walk-in Customers (Registered locally without user accounts)
  const customer4 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Thiago Rocha",
      phone: "(11) 97777-4444"
    }
  });
  const customer5 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Lucas Lima",
      phone: "(11) 97777-5555"
    }
  });
  const customer6 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Matheus Costa",
      phone: "(11) 97777-6666"
    }
  });
  const customer7 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Diego Almeida",
      phone: "(11) 97777-7777"
    }
  });
  const customer8 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Gustavo Souza",
      phone: "(11) 97777-8888"
    }
  });
  const customer9 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Rafael Carvalho",
      phone: "(11) 97777-9999"
    }
  });
  const customer10 = await prisma.customer.create({
    data: {
      organizationId: organization.id,
      name: "Gabriel Silva",
      phone: "(11) 96666-0000"
    }
  });

  // 8. Create Services
  console.log("💈 Creating Services...");
  const svcHaircut = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Corte de Elite",
      description:
        "Corte moderno personalizado utilizando máquina, tesoura e finalização premium.",
      price: new Decimal(65.0),
      durationMinutes: 40,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcBeard = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Barba Premium",
      description:
        "Design de barba tradicional, toalha quente, óleos aromáticos e pós-barba massageador.",
      price: new Decimal(45.0),
      durationMinutes: 30,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcCombo = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Combo Executivo",
      description:
        "Corte de Elite + Barba Premium com desconto exclusivo da casa.",
      price: new Decimal(100.0),
      durationMinutes: 70,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcShave = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Corte Clássico & Navalhado",
      description: "Corte tradicional clássico finalizado na navalha pura.",
      price: new Decimal(70.0),
      durationMinutes: 50,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcSelagem = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Selagem Térmica",
      description: "Alinhamento e redução de frizz capilar premium.",
      price: new Decimal(120.0),
      durationMinutes: 90,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcHidratacao = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Hidratação Profunda",
      description: "Tratamento de alto padrão de nutrição capilar.",
      price: new Decimal(50.0),
      durationMinutes: 30,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcInfantil = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Corte Kids",
      description: "Corte descontraído para crianças de até 12 anos.",
      price: new Decimal(50.0),
      durationMinutes: 30,
      status: ServiceStatus.ACTIVE
    }
  });
  const svcMassagem = await prisma.service.create({
    data: {
      organizationId: organization.id,
      name: "Massagem Capilar Estimulante",
      description:
        "Lavagem relaxante com massagem manual ativa estimuladora dos bulbos.",
      price: new Decimal(35.0),
      durationMinutes: 20,
      status: ServiceStatus.ACTIVE
    }
  });

  // 9. Create Packages & Items
  console.log("📦 Creating Packages...");
  const pkgVip = await prisma.package.create({
    data: {
      organizationId: organization.id,
      name: "Assinatura Combo Trimestral",
      description: "4 cortes e 4 barbas inclusos, válidos por 90 dias.",
      price: new Decimal(299.9),
      durationDays: 90,
      status: PackageStatus.ACTIVE
    }
  });

  await prisma.packageItem.create({
    data: { packageId: pkgVip.id, serviceId: svcHaircut.id, quantity: 4 }
  });
  await prisma.packageItem.create({
    data: { packageId: pkgVip.id, serviceId: svcBeard.id, quantity: 4 }
  });

  // Customer Adhesion to Packages
  await prisma.customerPackage.create({
    data: {
      customerId: customer1.id,
      packageId: pkgVip.id,
      remainingUses: 6,
      expiresAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
      status: CustomerPackageStatus.ACTIVE
    }
  });

  // 10. Create Plans
  console.log("💳 Creating Plans...");
  const planVIP = await prisma.plan.create({
    data: {
      organizationId: organization.id,
      name: "Clube BarberSync Black",
      description: "Acesso a cortes ilimitados durante o mês de assinatura.",
      price: new Decimal(149.9),
      status: PlanStatus.ACTIVE
    }
  });

  // Customer subscription
  await prisma.customerPlan.create({
    data: {
      customerId: customer2.id,
      planId: planVIP.id,
      startDate: new Date(),
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      status: CustomerPlanStatus.ACTIVE
    }
  });

  // 11. Create Appointments (Past and Future)
  console.log("📅 Creating Appointments...");

  // Past Completed Appointments
  const apptPast1 = await prisma.appointment.create({
    data: {
      organizationId: organization.id,
      customerId: customer1.id,
      barberId: barber1.id,
      unitId: unitCentro.id,
      serviceId: svcCombo.id,
      startAt: new Date("2026-08-10T10:00:00Z"),
      endAt: new Date("2026-08-10T11:10:00Z"),
      status: AppointmentStatus.COMPLETED,
      notes: "Cabelo degradê navalhado, barba aparada na toalha quente."
    }
  });

  const apptPast2 = await prisma.appointment.create({
    data: {
      organizationId: organization.id,
      customerId: customer2.id,
      barberId: barber2.id,
      unitId: unitCentro.id,
      serviceId: svcHaircut.id,
      startAt: new Date("2026-08-10T14:00:00Z"),
      endAt: new Date("2026-08-10T14:40:00Z"),
      status: AppointmentStatus.COMPLETED
    }
  });

  // Future Confirmed/Pending Appointments
  await prisma.appointment.create({
    data: {
      organizationId: organization.id,
      customerId: customer3.id,
      barberId: barber3.id,
      unitId: unitShopping.id,
      serviceId: svcBeard.id,
      startAt: new Date("2026-08-15T15:00:00Z"),
      endAt: new Date("2026-08-15T15:30:00Z"),
      status: AppointmentStatus.CONFIRMED
    }
  });

  await prisma.appointment.create({
    data: {
      organizationId: organization.id,
      customerId: customer4.id,
      barberId: barber4.id,
      unitId: unitShopping.id,
      serviceId: svcHaircut.id,
      startAt: new Date("2026-08-16T11:00:00Z"),
      endAt: new Date("2026-08-16T11:40:00Z"),
      status: AppointmentStatus.PENDING
    }
  });

  // 12. Create Feedbacks
  console.log("⭐ Creating Feedbacks...");
  await prisma.feedback.create({
    data: {
      organizationId: organization.id,
      customerId: customer1.id,
      appointmentId: apptPast1.id,
      barberId: barber1.id,
      unitId: unitCentro.id,
      rating: 5,
      comment:
        "Ricardo mandou benzão no degradê navalhado! Atendimento premium, café expresso cortesia sensacional.",
      status: FeedbackStatus.APPROVED
    }
  });

  await prisma.feedback.create({
    data: {
      organizationId: organization.id,
      customerId: customer2.id,
      appointmentId: apptPast2.id,
      barberId: barber2.id,
      unitId: unitCentro.id,
      rating: 5,
      comment:
        "Vitor é mestre dos clássicos. Corte rápido e extremamente preciso.",
      status: FeedbackStatus.APPROVED
    }
  });

  // 13. Create Careers (Jobs & Applications)
  console.log("💼 Creating Career Opportunities...");
  const jobBarber = await prisma.careerJob.create({
    data: {
      organizationId: organization.id,
      title: "Barbeiro Visagista Sênior",
      description:
        "Buscamos um profissional de ponta, apaixonado pelo ofício e com alto foco em experiência do cliente e técnicas de visagismo.",
      requirements:
        "Experiência mínima comprovada de 3 anos, domínio de técnicas de toalha quente e cortes clássicos/modernos, disponibilidade imediata.",
      benefits:
        "Comissão acima do mercado + Vale Transporte + Plano de Saúde + Treinamento e workshops Vertex Software gratuitos.",
      status: JobStatus.OPEN
    }
  });

  await prisma.careerApplication.create({
    data: {
      jobId: jobBarber.id,
      candidateName: "Julio Cesar",
      candidateEmail: "julio.barber@outlook.com",
      candidatePhone: "(11) 95555-4444",
      resumeUrl: "https://barberportfolio.example/juliocesar",
      coverLetter:
        "Olá equipe, sou especialista em cortes degradê e selagens, atuando na zona leste. Gostaria muito de me candidatar!",
      status: ApplicationStatus.RECEIVED
    }
  });

  console.log("🏁 Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
