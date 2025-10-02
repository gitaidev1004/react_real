import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h1>GTBank 금융 서비스</h1>
      <nav>
        <Link to="/">홈</Link>
        <Link to="/">로그인</Link>
      </nav>
    </header>
  );
}

export default Header;
