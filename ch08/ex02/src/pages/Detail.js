import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchAccountDetail } from "../api/bankApi";
import AccountDetail from "../components/AccountDetail";
import Loader from "../components/Loader";

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccountDetail(id)
      .then((data) => setAccount(data))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = (deleteId) => {
    // 실제 API 삭제 요청을 넣어도 되고, 여기서는 단순히 null 처리
    if (account && account.id === deleteId) {
      setAccount(null); // 현재 보고 있는 계좌를 삭제
    }
    // 삭제 후 목록으로 이동
    navigate("/");
  };

  if (loading) return <Loader />;

  return (
    <AccountDetail account={account} onDelete={handleDelete} />
  );
}

export default Detail;
