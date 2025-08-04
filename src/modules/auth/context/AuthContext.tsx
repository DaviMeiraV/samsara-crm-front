import {createContext,useContext,useState,type ReactNode,} from "react";
import { login as doLogin , type LoginResponse } from "../services/AuthServices"


// 1) Definimos a forma dos dados que o contexto vai expor
export interface AuthContextData {
    usuario: LoginResponse ["usuario"] | null;
    signIn: (email:string, senha:string ) => Promise<void>;
    signOut: () => void;
}

// 2) Criamos o contexto, inicialmente indefinido
const AuthContext = createContext<AuthContextData | undefined>(undefined);

// 3) Provider que envolve toda a app e disponibiliza o contexto

export function AuthProvider({ children }: { children: ReactNode }) {
 // 3.1) Estado que guarda os dados do usuário logado
    const [usuario, setUsuario] = useState<LoginResponse["usuario"] | null>(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });
 // 3.2) Função para realizar o login chamando o AuthService
    async function signIn (email: string, senha: string) {
        const data = await doLogin( email, senha );
  // salvamos token e usuário no localStorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.usuario));
    }
     // 3.3) Função de logout: limpa storage e estado
    function signOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUsuario(null);
    }
    return (
        <AuthContext.Provider value={{ usuario, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

// 4) Hook para acessar o contexto em outros componentes
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth deve ser usado dentro de um AuthProvider");
    }
    return context;
}