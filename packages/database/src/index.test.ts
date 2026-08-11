import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { PrismaClient, Role, AppointmentStatus } from "@prisma/client";
import { execSync } from "child_process";

// Dedicated PostgreSQL URL for testing
const TEST_DATABASE_URL =
  "postgresql://postgres:postgres_password_local@localhost:5432/barbersync_test?schema=public";

describe("Database Integration & Domain Model Tests", () => {
  let prisma: PrismaClient;

  beforeAll(async () => {
    console.log("⚡ Setting up isolated PostgreSQL test database...");

    // Programmatically push the schema to the isolated test database
    execSync("npx prisma db push --accept-data-loss", {
      env: {
        ...process.env,
        DATABASE_URL: TEST_DATABASE_URL
      },
      stdio: "ignore"
    });

    // Initialize Prisma Client pointing to the test database
    prisma = new PrismaClient({
      datasources: {
        db: {
          url: TEST_DATABASE_URL
        }
      }
    });

    // Clean up any residual data before tests
    await prisma.feedback.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.barberAssignment.deleteMany();
    await prisma.barber.deleteMany();
    await prisma.service.deleteMany();
    await prisma.unit.deleteMany();
    await prisma.user.deleteMany();
    await prisma.organization.deleteMany();
  });

  afterAll(async () => {
    if (prisma) {
      await prisma.$disconnect();
    }
  });

  it("should successfully create an Organization and isolate data (Multi-Tenancy)", async () => {
    // 1. Create Organization A
    const orgA = await prisma.organization.create({
      data: {
        name: "Barbearia Alfa",
        slug: "barbearia-alfa"
      }
    });

    // 2. Create Organization B
    const orgB = await prisma.organization.create({
      data: {
        name: "Barbearia Beta",
        slug: "barbearia-beta"
      }
    });

    // 3. Create a unit for each org
    const unitA = await prisma.unit.create({
      data: {
        organizationId: orgA.id,
        name: "Unidade Alfa Centro",
        address: "Rua A",
        number: "100",
        neighborhood: "Centro",
        city: "São Paulo",
        state: "SP",
        postalCode: "01000-000",
        phone: "11-1111",
        openingHours: {}
      }
    });

    const unitB = await prisma.unit.create({
      data: {
        organizationId: orgB.id,
        name: "Unidade Beta Centro",
        address: "Rua B",
        number: "200",
        neighborhood: "Centro",
        city: "São Paulo",
        state: "SP",
        postalCode: "02000-000",
        phone: "22-2222",
        openingHours: {}
      }
    });

    // Verify isolation - query units by organizationId
    const unitsOfA = await prisma.unit.findMany({
      where: { organizationId: orgA.id }
    });
    const unitsOfB = await prisma.unit.findMany({
      where: { organizationId: orgB.id }
    });

    expect(unitsOfA).toHaveLength(1);
    expect(unitsOfA[0]?.name).toBe("Unidade Alfa Centro");
    expect(unitsOfA[0]?.id).toBe(unitA.id);

    expect(unitsOfB).toHaveLength(1);
    expect(unitsOfB[0]?.name).toBe("Unidade Beta Centro");
    expect(unitsOfB[0]?.id).toBe(unitB.id);

    // Organization IDs should be strictly different
    expect(orgA.id).not.toBe(orgB.id);
  });

  it("should enforce unique constraint on Organization slug", async () => {
    // Attempt to create another organization with same slug "barbearia-alfa"
    await expect(
      prisma.organization.create({
        data: {
          name: "Outra Barbearia",
          slug: "barbearia-alfa"
        }
      })
    ).rejects.toThrow();
  });

  it("should successfully bind a Barber to a Unit and track history (BarberAssignment)", async () => {
    const org = await prisma.organization.findUniqueOrThrow({
      where: { slug: "barbearia-alfa" }
    });
    const unit1 = await prisma.unit.findFirstOrThrow({
      where: { organizationId: org.id }
    });

    // 1. Create a Barber
    const barber = await prisma.barber.create({
      data: {
        organizationId: org.id,
        name: "Ricardo Fade"
      }
    });

    // 2. Assign to Unit 1
    const assignment = await prisma.barberAssignment.create({
      data: {
        barberId: barber.id,
        unitId: unit1.id,
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-06-30")
      }
    });

    expect(assignment.id).toBeDefined();
    expect(assignment.barberId).toBe(barber.id);
    expect(assignment.unitId).toBe(unit1.id);
    expect(assignment.endDate?.toISOString()).toContain("2026-06-30");
  });

  it("should prevent creating overlapping appointments (scheduling conflict model simulation)", async () => {
    const org = await prisma.organization.findUniqueOrThrow({
      where: { slug: "barbearia-alfa" }
    });
    const unit = await prisma.unit.findFirstOrThrow({
      where: { organizationId: org.id }
    });
    const barber = await prisma.barber.findFirstOrThrow({
      where: { organizationId: org.id }
    });

    // Create customer and service
    const customer = await prisma.customer.create({
      data: {
        organizationId: org.id,
        name: "Bruno Cliente"
      }
    });

    const service = await prisma.service.create({
      data: {
        organizationId: org.id,
        name: "Corte",
        price: 60.0,
        durationMinutes: 30
      }
    });

    const appointmentStart = new Date("2026-08-20T10:00:00Z");
    const appointmentEnd = new Date("2026-08-20T10:30:00Z");

    // 1. Create original Appointment
    const appt1 = await prisma.appointment.create({
      data: {
        organizationId: org.id,
        unitId: unit.id,
        customerId: customer.id,
        barberId: barber.id,
        serviceId: service.id,
        startAt: appointmentStart,
        endAt: appointmentEnd,
        status: AppointmentStatus.CONFIRMED
      }
    });

    expect(appt1.id).toBeDefined();

    // 2. Simulate Conflict Validation
    // A new appointment overlaps if: StartTime < ExistingEndTime AND EndTime > ExistingStartTime
    const checkConflict = async (
      newStart: Date,
      newEnd: Date
    ): Promise<boolean> => {
      const existing = await prisma.appointment.findFirst({
        where: {
          barberId: barber.id,
          status: AppointmentStatus.CONFIRMED,
          startAt: { lt: newEnd },
          endAt: { gt: newStart }
        }
      });
      return existing !== null;
    };

    // Conflicting slot (10:15 to 10:45)
    const isConflict1 = await checkConflict(
      new Date("2026-08-20T10:15:00Z"),
      new Date("2026-08-20T10:45:00Z")
    );
    expect(isConflict1).toBe(true);

    // Free slot (10:30 to 11:00)
    const isConflict2 = await checkConflict(
      new Date("2026-08-20T10:30:00Z"),
      new Date("2026-08-20T11:00:00Z")
    );
    expect(isConflict2).toBe(false);
  });
});
