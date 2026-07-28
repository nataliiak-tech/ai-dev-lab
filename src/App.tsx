import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProfileSettings from "./pages/ProfileSettings";
import AiChat from "./pages/AiChat";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/profile" element={<ProfileSettings />} />
                <Route path="/chat" element={<AiChat />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;