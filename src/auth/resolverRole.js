export function resolverRole(user, roleMap = {}, superAdminEmails = []) {
  const rawEmail = typeof user === "string" ? user : user?.email;
  const email = String(rawEmail || "").trim().toLowerCase();
  if (!email) return "customer";

  const normalizedSuperAdmins = (Array.isArray(superAdminEmails) ? superAdminEmails : [])
    .map((e) => String(e).toLowerCase().trim())
    .filter(Boolean);

  if (normalizedSuperAdmins.includes(email) || roleMap[email] === "super_admin") {
    return "super_admin";
  }

  if (roleMap[email]) return roleMap[email];
  return "customer";
}
