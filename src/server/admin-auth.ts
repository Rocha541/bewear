import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

function getAdminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export async function getCurrentSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireAdmin() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/authetication");
  }

  const adminEmails = getAdminEmails();
  const userEmail = session.user.email?.toLowerCase();

  if (!userEmail || !adminEmails.includes(userEmail)) {
    redirect("/");
  }

  return session;
}

export async function assertAdmin() {
  const session = await getCurrentSession();
  const userEmail = session?.user?.email?.toLowerCase();

  if (!userEmail || !getAdminEmails().includes(userEmail)) {
    throw new Error("Acesso administrativo negado.");
  }

  return session;
}

