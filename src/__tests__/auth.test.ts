import { describe, expect, it, beforeEach } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/password";
import {
  authenticateUser,
  changeUserPassword,
  createUser,
  resetUsersStoreForTests,
} from "@/lib/users-store";

describe("Password hashing & users store", () => {
  beforeEach(() => {
    resetUsersStoreForTests();
  });

  it("hashes password with random salt and verifies in constant time", async () => {
    const first = await hashPassword("SecurePass1");
    const second = await hashPassword("SecurePass1");

    expect(first.salt).not.toBe(second.salt);
    expect(first.hash).not.toBe(second.hash);
    expect(await verifyPassword("SecurePass1", first.salt, first.hash)).toBe(true);
    expect(await verifyPassword("WrongPass1", first.salt, first.hash)).toBe(false);
  });

  it("creates user, prevents duplicate email, and omits password fields", async () => {
    const user = await createUser({
      name: "Sam Lee",
      email: "sam@example.com",
      company: "Acme",
      password: "Password1",
    });

    expect(user.email).toBe("sam@example.com");
    expect("passwordHash" in user).toBe(false);
    expect("passwordSalt" in user).toBe(false);

    await expect(
      createUser({
        name: "Sam Duplicate",
        email: "SAM@example.com",
        company: "Acme",
        password: "Password1",
      })
    ).rejects.toThrow(/already exists/i);
  });

  it("authenticates only matching password and supports password change", async () => {
    const user = await createUser({
      name: "Jordan Kim",
      email: "jordan@example.com",
      company: "Northstar",
      password: "OldPassword1",
    });

    expect(await authenticateUser("jordan@example.com", "Wrong1")).toBeNull();
    expect(await authenticateUser("jordan@example.com", "OldPassword1")).not.toBeNull();

    const wrongChange = await changeUserPassword(
      user.id,
      "WrongOld1",
      "NewPassword2"
    );
    expect(wrongChange).toBe("invalid_current");

    const okChange = await changeUserPassword(
      user.id,
      "OldPassword1",
      "NewPassword2"
    );
    expect(okChange).toBe("ok");

    expect(await authenticateUser("jordan@example.com", "OldPassword1")).toBeNull();
    expect(await authenticateUser("jordan@example.com", "NewPassword2")).not.toBeNull();
  });
});
