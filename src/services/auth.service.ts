import { UrlService } from ".";
import { ApiError } from ".";
import { TokenService } from ".";

export const AuthService = {
  async login(email: string, password: string) {
    const response = await fetch(`${UrlService.api}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.error || "Error al iniciar sesión",
      );
    }

    return data;
  },

  async verifyToken(): Promise<{ valid: boolean; user?: any }> {
    const token = TokenService.getToken();

    if (!token) {
      return { valid: false };
    }

    try {
      const response = await fetch(`${UrlService.api}/auth/verify`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        TokenService.clearToken();
        return { valid: false };
      }

      if (!response.ok) {
        throw new ApiError(response.status, "Error al verificar token");
      }

      const data = await response.json();
      return { valid: data.valid };
    } catch (error) {
      TokenService.clearToken();
      return { valid: false };
    }
  },

  async register(username: string, email: string, password: string) {
    const response = await fetch(`${UrlService.api}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(response.status, data.error || "Error al registrarse");
    }

    return data;
  },

  async recoverPassword(email: string) {
    const response = await fetch(`${UrlService.api}/auth/recover`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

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
    const response = await fetch(`${UrlService.api}/auth/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code, newPassword }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data.error || "Error al restablecer la contraseña",
      );
    }

    return data;
  },

  logout() {
    TokenService.clearToken();
  },
};
