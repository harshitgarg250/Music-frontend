import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layouts/app-shell'
import { AuthShell } from './layouts/auth-shell'
import { HomePage } from './pages/home'
import { BrowsePage } from './pages/browse'
import { SearchPage } from './pages/search'
import { PlaylistsPage } from './pages/playlists'
import { FavoritesPage } from './pages/favorites'
import { AdminPage } from './pages/admin'
import { LoginPage } from './pages/auth/login'
import { RegisterPage } from './pages/auth/register'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="browse" element={<BrowsePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="playlists" element={<PlaylistsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="admin" element={<AdminPage />} />
      </Route>

      <Route path="/auth" element={<AuthShell />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
