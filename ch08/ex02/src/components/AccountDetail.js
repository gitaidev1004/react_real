import { useNavigate } from "react-router-dom";

function AccountDetail({ account, onDelete }) {
  const navigate = useNavigate();

  if (!account) return <p>정보가 없습니다.</p>;

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      `${account.name} 계좌를 해지하시겠습니까?`
    );
    if (confirmDelete) {
      onDelete(account.id); // 부모(Detail)에서 삭제 처리
      alert("계좌가 해지되었습니다.");
      navigate("/"); // 목록 화면으로 이동
    }
  };

  return (
    <div className="account-detail">
      <h2>{account.name} 계좌 정보</h2>
      <p>계좌번호: {account.number}</p>
      <p>잔액: {account.balance}원</p>
      <p>상태: {account.status}</p>

      <button
        onClick={handleDelete}
        style={{ background: "red", color: "white", marginTop: "10px", border: "none" }}
      >
        계좌 해지
      </button>
    </div>
  );
}

export default AccountDetail;