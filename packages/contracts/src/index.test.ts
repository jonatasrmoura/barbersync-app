import { describe, it, expect } from "vitest";
import {
  CreateAppointmentSchema,
  CreateServiceSchema,
  CreatePackageSchema,
  CreatePlanSchema,
  CreateCustomerSchema,
  CreateBarberSchema,
  MoneySchema,
  OpeningHoursSchema
} from "./index.js";

describe("Contracts & Validation Schemas Unit Tests", () => {
  describe("MoneySchema", () => {
    it("should validate correct decimal representations", () => {
      expect(MoneySchema.safeParse("65.00").success).toBe(true);
      expect(MoneySchema.safeParse("100").success).toBe(true);
      expect(MoneySchema.safeParse("299.9").success).toBe(true);
    });

    it("should fail on invalid money formats", () => {
      expect(MoneySchema.safeParse("65.000").success).toBe(false); // Too many decimals
      expect(MoneySchema.safeParse("abc").success).toBe(false); // Text
      expect(MoneySchema.safeParse("-10.00").success).toBe(false); // Negative regex mismatch
    });
  });

  describe("OpeningHoursSchema", () => {
    it("should validate valid opening hours structures", () => {
      const validHours = {
        monday: { start: "09:00", end: "18:00" },
        tuesday: { start: "09:00", end: "18:00" },
        wednesday: null,
        thursday: null,
        friday: null,
        saturday: null,
        sunday: null
      };
      expect(OpeningHoursSchema.safeParse(validHours).success).toBe(true);
    });

    it("should fail on invalid clock formats", () => {
      const invalidHours = {
        monday: { start: "9:00", end: "18:00" }, // missing padding zero
        tuesday: null,
        wednesday: null,
        thursday: null,
        friday: null,
        saturday: null,
        sunday: null
      };
      expect(OpeningHoursSchema.safeParse(invalidHours).success).toBe(false);
    });
  });

  describe("CreateBarberSchema", () => {
    it("should validate a valid barber payload", () => {
      const barber = {
        name: "Ricardo Fade",
        bio: "Especialista em degradê.",
        avatarUrl: "https://avatar.example/ricardo.png",
        phone: "11988887777",
        email: "ricardo@barbersync.com"
      };
      expect(CreateBarberSchema.safeParse(barber).success).toBe(true);
    });

    it("should fail if name is too short", () => {
      const barber = { name: "R" };
      const result = CreateBarberSchema.safeParse(barber);
      expect(result.success).toBe(false);
    });
  });

  describe("CreateCustomerSchema", () => {
    it("should validate a valid customer payload", () => {
      const customer = { name: "Carlos Oliveira", phone: "11977775555" };
      expect(CreateCustomerSchema.safeParse(customer).success).toBe(true);
    });

    it("should validate customer without phone (walk-ins)", () => {
      const customer = { name: "Carlos Walker" };
      expect(CreateCustomerSchema.safeParse(customer).success).toBe(true);
    });
  });

  describe("CreateServiceSchema", () => {
    it("should validate a valid service definition", () => {
      const service = {
        name: "Corte de Elite",
        description: "Corte premium.",
        price: "65.00",
        durationMinutes: 40
      };
      expect(CreateServiceSchema.safeParse(service).success).toBe(true);
    });

    it("should fail on non-positive duration", () => {
      const service = {
        name: "Corte",
        price: "50.00",
        durationMinutes: 0
      };
      expect(CreateServiceSchema.safeParse(service).success).toBe(false);
    });
  });

  describe("CreateAppointmentSchema", () => {
    const validAppointment = {
      unitId: "00000000-0000-0000-0000-000000000000",
      customerId: "11111111-1111-1111-1111-111111111111",
      barberId: "22222222-2222-2222-2222-222222222222",
      serviceId: "33333333-3333-3333-3333-333333333333",
      startAt: "2026-08-11T15:30:00.000Z",
      notes: "Cabelo e barba."
    };

    it("should validate a completely correct appointment payload", () => {
      expect(CreateAppointmentSchema.safeParse(validAppointment).success).toBe(true);
    });

    it("should fail on invalid UUID formats", () => {
      const invalid = { ...validAppointment, barberId: "invalid-uuid" };
      expect(CreateAppointmentSchema.safeParse(invalid).success).toBe(false);
    });

    it("should fail on invalid datetime formats", () => {
      const invalid = { ...validAppointment, startAt: "11/08/2026 15:30" };
      expect(CreateAppointmentSchema.safeParse(invalid).success).toBe(false);
    });
  });

  describe("CreatePackageSchema", () => {
    it("should validate a correct promo package", () => {
      const promo = {
        name: "COMBO VIP",
        description: "4 cortes inclusos.",
        price: "199.90",
        durationDays: 60,
        items: [
          { serviceId: "00000000-0000-0000-0000-000000000000", quantity: 4 }
        ]
      };
      expect(CreatePackageSchema.safeParse(promo).success).toBe(true);
    });

    it("should fail if no services are included", () => {
      const promo = {
        name: "COMBO VAZIO",
        price: "100.00",
        durationDays: 30,
        items: []
      };
      expect(CreatePackageSchema.safeParse(promo).success).toBe(false);
    });
  });

  describe("CreatePlanSchema", () => {
    it("should validate correct plan definitions", () => {
      const plan = { name: "Assinatura Mensal VIP", price: "120.00" };
      expect(CreatePlanSchema.safeParse(plan).success).toBe(true);
    });
  });
});
