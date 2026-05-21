const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL;

type DirectusErrorResponse = {
  errors?: Array<{
    message?: string;
    extensions?: {
      reason?: string;
      code?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

type DirectusRole = {
  id?: string;
  name?: string;
};

export type DirectusUser = {
  id: string;
  email?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  avatar?: string | null;
  role?: string | DirectusRole | null;
  status?: string | null;
  phone?: string | null;
  birth_date?: string | null;
};

type DirectusLoginResponse = {
  data?: {
    access_token?: string;
    refresh_token?: string;
    expires?: number;
  };
};

function getDirectusUrl() {
  if (!DIRECTUS_URL) {
    throw new Error("Не задан NEXT_PUBLIC_DIRECTUS_URL");
  }

  return DIRECTUS_URL.replace(/\/$/, "");
}

export function getAppBaseUrl() {
  const baseUrl =
    process.env.NEXTAUTH_URL ??
    process.env.AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL;

  if (!baseUrl) {
    throw new Error("Не задан URL приложения");
  }

  return baseUrl.replace(/\/$/, "");
}

export async function parseDirectusError(response: Response) {
  let payload: DirectusErrorResponse | null = null;

  try {
    payload = (await response.json()) as DirectusErrorResponse;
  } catch {
    payload = null;
  }

  return (
    payload?.errors?.[0]?.extensions?.reason ||
    payload?.errors?.[0]?.message ||
    payload?.error?.message ||
    `Directus error ${response.status}`
  );
}

export async function loginWithDirectus(email: string, password: string) {
  const response = await fetch(`${getDirectusUrl()}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email,
      password,
      mode: "json",
    }),
  });

  if (!response.ok) {
    throw new Error(await parseDirectusError(response));
  }

  const payload = (await response.json()) as DirectusLoginResponse;
  const accessToken = payload.data?.access_token;

  if (!accessToken) {
    throw new Error("Directus не вернул access token");
  }

  return accessToken;
}

export async function getCurrentDirectusUser(
  accessToken: string,
  fallbackEmail?: string
) {
  const response = await fetch(
    `${getDirectusUrl()}/users/me?fields=id,email,first_name,last_name,avatar,role.name,role.id,status,phone`,
    {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(await parseDirectusError(response));
  }

  const payload = (await response.json()) as { data?: DirectusUser };

  if (!payload.data?.id) {
    throw new Error("Directus не вернул id пользователя");
  }

  return {
    ...payload.data,
    email: payload.data.email ?? fallbackEmail ?? null,
  };
}

export function getDirectusRoleName(role: DirectusUser["role"]) {
  if (!role) return "customer";
  if (typeof role === "string") return role;
  return role.name || role.id || "customer";
}

export async function registerDirectusUser(params: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}) {
  const verificationUrl = `${getAppBaseUrl()}/verify-email`;

  const response = await fetch(`${getDirectusUrl()}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...params,
      verification_url: verificationUrl,
    }),
  });

  if (!response.ok) {
    throw new Error(await parseDirectusError(response));
  }
}

export async function verifyDirectusUserEmail(token: string) {
  const verifyUrl = new URL("/users/register/verify-email", getDirectusUrl());
  verifyUrl.searchParams.set("token", token);

  const response = await fetch(
    verifyUrl.toString(),
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(await parseDirectusError(response));
  }
}
