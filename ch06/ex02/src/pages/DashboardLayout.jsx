import { Outlet, Link } from 'react-router-dom';
export default function DashboardLayout(){
  return (
    <div>
      <header>
        <h2>Dashboard</h2>
        <nav>
          <Link to="/dashboard">Overview</Link> | <Link to="reports">Reports</Link>
        </nav>
      </header>
      <Outlet/>
    </div>
  );
}