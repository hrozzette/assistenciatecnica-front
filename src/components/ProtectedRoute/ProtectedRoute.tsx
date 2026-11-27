
import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

function ProtectedRoute({ children }: Props) {
    const usuarioLogado = localStorage.getItem("usuarioLogado");

    if (!usuarioLogado) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;