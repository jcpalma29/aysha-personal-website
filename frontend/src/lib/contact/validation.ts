export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  message: string;
}

export type ContactField = keyof ContactPayload;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  role: 120,
  messageMin: 10,
  message: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser form and the server route so both enforce identical rules. */
export function validateContact(input: Partial<Record<ContactField, unknown>>, allowedRoles?: string[]) {
  const value = (key: ContactField) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const data: ContactPayload = {
    firstName: value("firstName"),
    lastName: value("lastName"),
    email: value("email").toLowerCase(),
    role: value("role"),
    message: value("message"),
  };
  const errors: ContactErrors = {};

  if (!data.firstName || data.firstName.length > CONTACT_LIMITS.name) errors.firstName = "required";
  if (!data.lastName || data.lastName.length > CONTACT_LIMITS.name) errors.lastName = "required";
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > CONTACT_LIMITS.email) errors.email = "invalid";
  if (
    !data.role ||
    data.role.length > CONTACT_LIMITS.role ||
    (allowedRoles?.length && !allowedRoles.includes(data.role))
  )
    errors.role = "invalid";
  if (data.message.length < CONTACT_LIMITS.messageMin || data.message.length > CONTACT_LIMITS.message)
    errors.message = "invalid";

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
