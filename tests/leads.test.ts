import { afterEach, describe, expect, it } from "vitest";
import { escapeCsvCell } from "@/lib/leads/csv";
import { leadSubmissionSchema, leadUpdateSchema } from "@/lib/leads/lead.schema";
import {
  createAdminSession,
  verifyAdminCredentials,
  verifyAdminSession,
} from "@/lib/leads/security";

const originalEnv = {
  username: process.env.CONTACT_ADMIN_USERNAME,
  password: process.env.CONTACT_ADMIN_PASSWORD,
  secret: process.env.CONTACT_SESSION_SECRET,
};

function configureAdmin() {
  process.env.CONTACT_ADMIN_USERNAME = "ditto-admin";
  process.env.CONTACT_ADMIN_PASSWORD = "a-long-test-password";
  process.env.CONTACT_SESSION_SECRET = "test-secret-that-is-long-enough-for-signing";
}

afterEach(() => {
  if (originalEnv.username === undefined) {
    delete process.env.CONTACT_ADMIN_USERNAME;
  } else {
    process.env.CONTACT_ADMIN_USERNAME = originalEnv.username;
  }
  if (originalEnv.password === undefined) {
    delete process.env.CONTACT_ADMIN_PASSWORD;
  } else {
    process.env.CONTACT_ADMIN_PASSWORD = originalEnv.password;
  }
  if (originalEnv.secret === undefined) {
    delete process.env.CONTACT_SESSION_SECRET;
  } else {
    process.env.CONTACT_SESSION_SECRET = originalEnv.secret;
  }
});

describe("lead submission validation", () => {
  it("accepts valid details and requires contact consent", () => {
    const submission = {
      name: "Ada Example",
      phone: "+234 801 234 5678",
      email: "ada@example.test",
      propertyOfInterest: "general",
      consent: true,
    };

    expect(leadSubmissionSchema.safeParse(submission).success).toBe(true);
    expect(
      leadSubmissionSchema.safeParse({ ...submission, consent: false }).success
    ).toBe(false);
  });

  it("rejects invalid phone characters and malformed referral codes", () => {
    const submission = {
      name: "Ada Example",
      phone: "call me please",
      email: "ada@example.test",
      propertyOfInterest: "general",
      referralCode: "not a valid code!",
      consent: true,
    };

    expect(leadSubmissionSchema.safeParse(submission).success).toBe(false);
  });

  it("requires an email address and property of interest", () => {
    const submission = {
      name: "Ada Example",
      phone: "+234 801 234 5678",
      consent: true,
    };

    expect(leadSubmissionSchema.safeParse(submission).success).toBe(false);
    expect(
      leadSubmissionSchema.safeParse({
        ...submission,
        email: "ada@example.test",
      }).success
    ).toBe(false);
  });

  it("accepts only meaningful lead updates", () => {
    expect(leadUpdateSchema.safeParse({ status: "CONTACTED" }).success).toBe(
      true
    );
    expect(leadUpdateSchema.safeParse({}).success).toBe(false);
  });
});

describe("lead administration security helpers", () => {
  it("verifies server-configured credentials and signed sessions", () => {
    configureAdmin();

    expect(verifyAdminCredentials("ditto-admin", "a-long-test-password")).toBe(
      true
    );
    expect(verifyAdminCredentials("ditto-admin", "wrong-password")).toBe(false);

    const token = createAdminSession();
    expect(verifyAdminSession(token)).toBe(true);
    expect(verifyAdminSession(`${token}tampered`)).toBe(false);
  });
});

describe("CSV export escaping", () => {
  it("quotes cells and neutralizes spreadsheet formulas", () => {
    expect(escapeCsvCell('=HYPERLINK("https://example.test")')).toBe(
      '"\'=HYPERLINK(""https://example.test"")"'
    );
    expect(escapeCsvCell("ordinary, value")).toBe('"ordinary, value"');
  });
});
