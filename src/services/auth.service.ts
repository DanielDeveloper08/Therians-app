export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const AuthService = {
  async login(email: string, password: string) {
    console.log("ENV:", import.meta.env);
    console.log("API:", import.meta.env.VITE_APP_URL_API);

    const response = await fetch(
      `${import.meta.env.VITE_APP_URL_API}/auth/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.error || "Error al iniciar sesión",
      );
    }

    return data;
  },

  async register(username: string, email: string, password: string) {
    const response = await fetch(
      `${import.meta.env.VITE_APP_URL_API}/auth/register`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(response.status, data.error || "Error al registrarse");
    }

    return data;
  },

  async recoverPassword(email: string) {
    const response = await fetch(
      `${import.meta.env.VITE_APP_URL_API}/auth/recover`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.error || "Error al recuperar contraseña",
      );
    }

    return data;
  },

  async resetPassword(email: string, code: string, newPassword: string) {
    const response = await fetch(
      `${import.meta.env.VITE_APP_URL_API}/auth/reset`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, newPassword }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.error || "Error al restablecer la contraseña",
      );
    }

    return data;
  },
};
