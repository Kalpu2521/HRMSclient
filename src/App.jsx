import Login from './components/Login';
import Signup from './components/Signup';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Pannel from './components/Admin/Pannel';
import Dashboard from './components/Admin/Dashboard';
import Employees from './components/Pages/Employees';
import Attedence from './components/Pages/Attedence';
import Leave_Request from './components/Pages/Leave_Request';
import Payroll from './components/Pages/Payroll';
import Performance from './components/Pages/Performance';
import Reports from './components/Pages/Reports';
import Settings from './components/Pages/Settings';
export const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Navigate to="/login" replace />} />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/admin' element={<Pannel/>} >
        <Route index element={<Dashboard/>} />
        <Route path='dashboard' element={<Dashboard/>} />
        <Route path='employees' element={<Employees/>} />
        <Route path='attendance' element={<Attedence/>} />
        <Route path='leave/requests' element={<Leave_Request/>} />
        <Route path='payroll' element={<Payroll/>} />
        <Route path='performance' element={<Performance/>} />
        <Route path='reports' element={<Reports/>} />
        <Route path='settings' element={<Settings/>} />
      </Route>
    </Routes>
    </BrowserRouter>

    </>
  )
}
export default App;