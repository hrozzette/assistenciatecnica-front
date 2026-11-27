
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PLogin from "./pages/PLogin/PLogin";
import PInicio from "./pages/PInicio/Pinicio";
import PInicioLogado from "./pages/PInicio/PinicioLogado";
import PClientes from "./pages/PClientes/PClientes";
import PCadastroCliente from "./pages/PCadastroCliente/PCadastroCliente";
import PEquipamentos from "./pages/PEquipamentos/PEquipamentos";
import PCadastroEquipamento from "./pages/PCadastroEquipamento/PCadastroEquipamento";
import PAgendamentos from "./pages/PAgendamentos/PAgendamentos";
import PCadastroAgendamento from "./pages/PCadastroAgendamento/PCadastroAgendamento";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PInicio />} />
                <Route path="/login" element={<PLogin />} />
                <Route path="/inicio" element={<ProtectedRoute><PInicioLogado /></ProtectedRoute>} />
                <Route path="/clientes" element={<ProtectedRoute><PClientes /></ProtectedRoute>} />
                <Route path="/clientes/cadastrar" element={<ProtectedRoute><PCadastroCliente /></ProtectedRoute>} />
                <Route path="/clientes/editar/:id" element={<ProtectedRoute><PCadastroCliente /></ProtectedRoute>} />
                <Route path="/equipamentos" element={<ProtectedRoute><PEquipamentos /></ProtectedRoute>} />
                <Route path="/equipamentos/cadastrar" element={<ProtectedRoute><PCadastroEquipamento /></ProtectedRoute>} />
                <Route path="/equipamentos/editar/:id" element={<ProtectedRoute><PCadastroEquipamento /></ProtectedRoute>} />
                <Route path="/agendamentos" element={<ProtectedRoute><PAgendamentos /></ProtectedRoute>} />
                <Route path="/agendamentos/cadastrar" element={<ProtectedRoute><PCadastroAgendamento /></ProtectedRoute>} />
                <Route path="/agendamentos/editar/:id" element={<ProtectedRoute><PCadastroAgendamento /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;