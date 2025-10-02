import React, { useEffect, useState } from "react";
import { fetchAccounts } from "../api/bankApi";
import AccountList from "../components/AccountList";
import Loader from "../components/Loader";

function Home() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAccounts()
      .then((data) => setAccounts(data))
      .catch(() => setError("계좌 정보를 가져오지 못했습니다."))
      .finally(() => setLoading(false));
  }, []);

  // ✅ 계좌 해지 처리 함수
  const handleDelete = (id) => {
    setAccounts((prev) => prev.filter((acc) => acc.id !== id));
  };

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  // ✅ AccountList에 삭제 핸들러 내려줌
  return <AccountList accounts={accounts} onDelete={handleDelete} />;
}

export default Home;
