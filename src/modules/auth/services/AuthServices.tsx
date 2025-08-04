 import api from "../../../services/api";

export interface LoginResponse {
       token:string;
       usuario: {
        id: number;
        nome: string;
        email: string;
        empresaId: number;
        roles: string[];
       };
}

export function login (email: string, senha: string) : Promise<LoginResponse> {
    return api
      .post<LoginResponse>("/auth/login", {email,senha})
      .then ((res) => res.data);
}