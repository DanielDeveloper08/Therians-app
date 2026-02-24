import { TokenService } from "./token.service";
import { ApiError } from "./ApiError";

// Event para notificar cuando se recibe un 401 (sesión expirada)
type UnauthorizedCallback = () => void;
let unauthorizedCallback: UnauthorizedCallback | null = null;

export const HttpService = {
  /**
   * Configura el callback que se ejecutará cuando se reciba un 401
   */
  setUnauthorizedCallback(callback: UnauthorizedCallback) {
    unauthorizedCallback = callback;
  },

  /**
   * Realiza una petición HTTP con el token automáticamente
   * Si recibe un 401, limpia el token y ejecuta el callback
   */
  async request<T = any>(
    url: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = TokenService.getToken();

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    // Agregar token si existe
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Manejar 401 - Sesión expirada
    if (response.status === 401) {
      TokenService.clearToken();
      
      if (unauthorizedCallback) {
        unauthorizedCallback();
      }

      throw new ApiError(401, "Sesión expirada. Por favor, inicia sesión nuevamente.");
    }

    // Manejar otros errores HTTP
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new ApiError(
        response.status,
        data.error || data.message || `Error ${response.status}`
      );
    }

    // Retornar datos JSON
    return response.json();
  },

  /**
   * GET request
   */
  async get<T = any>(url: string, options?: RequestInit): Promise<T> {
    return this.request<T>(url, { ...options, method: "GET" });
  },

  /**
   * POST request
   */
  async post<T = any>(
    url: string,
    body?: any,
    options?: RequestInit
  ): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  /**
   * PUT request
   */
  async put<T = any>(
    url: string,
    body?: any,
    options?: RequestInit
  ): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    });
  },

  /**
   * DELETE request
   */
  async delete<T = any>(url: string, options?: RequestInit): Promise<T> {
    return this.request<T>(url, { ...options, method: "DELETE" });
  },

  /**
   * PATCH request
   */
  async patch<T = any>(
    url: string,
    body?: any,
    options?: RequestInit
  ): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: "PATCH",
      body: body ? JSON.stringify(body) : undefined,
    });
  },
};
