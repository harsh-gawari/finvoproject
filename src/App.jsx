import { Navigate, Route, Routes } from 'react-router-dom';
import Register from './components/profile/Register'
import Profile from './components/profile/Profile';
import Dashboard from './components/Dashboard/Dashboard'
import Home from './components/home/Home'
import Start from './components/home/Start'
import Navbar from './components/home/Navbar';
import DailyEntries from './components/profile/DailyEntries';
import AddEmployee from './components/staffhub/AddEmployee';
import ViewEmployee from './components/staffhub/ViewEmployee';

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to='/login' replace />;
}

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Navbar />}>
          <Route index element={<Start />} />
          <Route path='login' element={<Home />} />
          <Route path='register' element={<Register />} />
          <Route path='profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path='dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path='staffhub'>
            <Route path='add-employee' element={<ProtectedRoute><AddEmployee /></ProtectedRoute>} />
            <Route path='view-employee' element={<ProtectedRoute><ViewEmployee /></ProtectedRoute>} />
          </Route>
          <Route path='dailyentries' element={<ProtectedRoute><DailyEntries /></ProtectedRoute>} />
        </Route>
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </div>
  )
}

export default App
