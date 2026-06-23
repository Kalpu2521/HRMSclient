import Login from './Components/Login';
import Signup from './Components/Signup';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Pannel from './Components/Admin/Pannel';
import Dashboard from './Components/Admin/Dashboard';
import Employees from './Components/Pages/Employees';
import Attedence from './Components/Pages/Attedence';
import Leave_Request from './Components/Pages/Leave_Request';
import Payroll from './Components/Pages/Payroll';
import Performance from './Components/Pages/Performance';
import Reports from './Components/Pages/Reports';
import Settings from './Components/Pages/Settings';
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