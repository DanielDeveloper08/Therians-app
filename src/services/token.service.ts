const TOKEN_KEY = "auth_token";
const EXPIRY_KEY = "auth_token_expiry";

export const TokenService = {
  /**
   * Guarda el token en localStorage con su tiempo de expiración
   * @param token - Token JWT del backend
   * @param expiresIn - Tiempo de expiración en segundos (default: 3600 = 1 hora)
   * @param user - Datos del usuario autenticado
   */
  saveToken(token: string, expiresIn: number = 3600, user: any): void {
    const expiresAt = Date.now() + expiresIn * 1000; // Convertir a milisegundos
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(EXPIRY_KEY, expiresAt.toString());
    localStorage.setItem("auth_user", JSON.stringify(user));
  },

  /**
   * Obtiene el token si existe y no ha expirado
   * @returns Token válido o null si no existe o expiró
   */
  getToken(): string | null {
    const token = localStorage.getItem(TOKEN_KEY);
    const expiryStr = localStorage.getItem(EXPIRY_KEY);

    if (!token || !expiryStr) {
      return null;
    }

    const expiresAt = parseInt(expiryStr, 10);
    const now = Date.now();

    // Verificar si el token expiró
    if (now >= expiresAt) {
      this.clearToken();
      return null;
    }

    return token;
  },

  /**
   * Verifica si hay un token válido almacenado
   */
  hasValidToken(): boolean {
    return this.getToken() !== null;
  },

  /**
   * Elimina el token del localStorage
   */
  clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EXPIRY_KEY);
    localStorage.removeItem("auth_user");
  },

  /**
   * Obtiene el tiempo restante hasta la expiración en segundos
   * @returns Segundos restantes o 0 si no hay token o ya expiró
   */
  getTimeUntilExpiry(): number {
    const expiryStr = localStorage.getItem(EXPIRY_KEY);
    if (!expiryStr) return 0;

    const expiresAt = parseInt(expiryStr, 10);
    const now = Date.now();
    const remaining = Math.max(0, Math.floor((expiresAt - now) / 1000));

    return remaining;
  },
};
