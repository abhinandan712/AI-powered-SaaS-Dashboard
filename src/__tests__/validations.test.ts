import { describe, expect, it } from "vitest";
import {
  loginSchema,
  registerSchema,
  projectSchema,
  passwordChangeSchema,
} from "@/lib/validations";

describe("Zod validation schemas", () => {
  it("accepts valid login credentials", () => {
    const result = loginSchema.safeParse({
      email: "user@company.com",
      password: "password123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short password on login", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "123",
    });
    expect(result.success).toBe(false);
  });

  it("enforces matching passwords on registration", () => {
    const mismatch = registerSchema.safeParse({
      name: "Alex Rivera",
      email: "alex@company.com",
      company: "Acme Corp",
      password: "Password1",
      confirmPassword: "Password2",
    });
    expect(mismatch.success).toBe(false);

    const valid = registerSchema.safeParse({
      name: "Alex Rivera",
      email: "alex@company.com",
      company: "Acme Corp",
      password: "Password1",
      confirmPassword: "Password1",
    });
    expect(valid.success).toBe(true);
  });

  it("validates project creation fields", () => {
    const invalid = projectSchema.safeParse({
      name: "A",
      description: "Too short",
      status: "Active",
      priority: "High",
      model: "Gemini 2.5 Flash",
      owner: "Alex",
    });
    expect(invalid.success).toBe(false);

    const valid = projectSchema.safeParse({
      name: "Churn Predictor",
      description: "Predicts at-risk SaaS accounts from product usage logs.",
      status: "Active",
      priority: "High",
      model: "Gemini 2.5 Flash",
      owner: "Alex Rivera",
    });
    expect(valid.success).toBe(true);
  });

  it("validates password changes", () => {
    const valid = passwordChangeSchema.safeParse({
      currentPassword: "OldPassword1",
      newPassword: "NewPassword9",
      confirmNewPassword: "NewPassword9",
    });
    expect(valid.success).toBe(true);
  });
});
