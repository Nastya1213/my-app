import { getImageUrl } from "@/lib/directus";
import { parseDirectusError, type DirectusUser } from "@/lib/directus-auth";

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
const DIRECTUS_TOKEN = process.env.DIRECTUS_TOKEN;

type DirectusUserResponse = {
  data?: DirectusUser;
};

function getDirectusAdminConfig() {
  if (!DIRECTUS_URL) {
    throw new Error("Не задан NEXT_PUBLIC_DIRECTUS_URL");
  }

  if (!DIRECTUS_TOKEN) {
    throw new Error("Не задан DIRECTUS_TOKEN");
  }

  return {
    directusUrl: DIRECTUS_URL.replace(/\/$/, ""),
    token: DIRECTUS_TOKEN,
  };
}

function mapUser(user: DirectusUser) {
  const firstName = user.first_name ?? "";
  const lastName = user.last_name ?? "";
  const fullName = `${firstName} ${lastName}`.trim();

  return {
    id: user.id,
    first_name: firstName,
    last_name: lastName,
    name: fullName || user.email,
    email: user.email,
    phone: user.phone ?? null,
    birth_date: user.birth_date ?? null,
    image: getImageUrl(user.avatar),
    is_active: user.status === "active",
    created_at: null,
    emailVerified: user.status === "active" ? new Date() : null,
    role:
      typeof user.role === "string"
        ? { id: user.role, name: user.role }
        : user.role
          ? {
              id: user.role.id ?? "",
              name: user.role.name ?? user.role.id ?? "",
            }
          : null,
  };
}

export async function getUserById(id: string) {
  const { directusUrl, token } = getDirectusAdminConfig();

  const response = await fetch(
    `${directusUrl}/users/${id}?fields=*,role.id,role.name`,
    {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(await parseDirectusError(response));
  }

  const payload = (await response.json()) as DirectusUserResponse;

  if (!payload.data?.id) {
    throw new Error("Пользователь не найден");
  }

  return mapUser(payload.data);
}

export async function updateUserById(
  id: string,
  data: {
    first_name?: string;
    last_name?: string;
    phone?: string | null;
    birth_date?: string | null;
  }
) {
  const { directusUrl, token } = getDirectusAdminConfig();

  const response = await fetch(`${directusUrl}/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(await parseDirectusError(response));
  }
}
