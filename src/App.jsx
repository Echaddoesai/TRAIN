import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Mission1 from './pages/Mission1';
import Mission2 from './pages/Mission2';
import Mission3 from './pages/Mission3';
import Mission4 from './pages/Mission4';
import Mission5 from './pages/Mission5';
import Quiz from './pages/Quiz';
import Vault from './pages/Vault';
import { MISSIONS } from './utils/progress';

function MissionSidebar() {
  return (
    <nav className="space-y-1 text-sm">
      {MISSIONS.map((m) => (
        <NavLink
          key={m.path}
          to={m.path}
          className={({ isActive }) =>
            `block rounded px-3 py-2 transition-colors ${
              isActive
                ? 'bg-ink-gold/15 text-ink-gold'
                : 'text-ink-text/60 hover:text-ink-gold'
            }`
          }
        >
          M{String(m.id).padStart(2, '0')}: {m.title}
        </NavLink>
      ))}
      <NavLink
        to="/quiz"
        className={({ isActive }) =>
          `block rounded px-3 py-2 transition-colors ${
            isActive ? 'bg-ink-gold/15 text-ink-gold' : 'text-ink-text/60 hover:text-ink-gold'
          }`
        }
      >
        Certification
      </NavLink>
      <NavLink
        to="/vault"
        className={({ isActive }) =>
          `block rounded px-3 py-2 transition-colors ${
            isActive ? 'bg-ink-gold/15 text-ink-gold' : 'text-ink-text/60 hover:text-ink-gold'
          }`
        }
      >
        The Vault
      </NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout sidebar={<MissionSidebar />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mission-1" element={<Mission1 />} />
          <Route path="/mission-2" element={<Mission2 />} />
          <Route path="/mission-3" element={<Mission3 />} />
          <Route path="/mission-4" element={<Mission4 />} />
          <Route path="/mission-5" element={<Mission5 />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/vault" element={<Vault />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
