import { useState } from "react";
import { Link } from "react-router-dom";

function AccountList({ accounts }) {
  const [accountList, setAccountList] = useState(accounts || []);
  const [newName, setNewName] = useState("");
  const [newBalance, setNewBalance] = useState("");

  // ✅ 계좌 추가
  const handleAddAccount = () => {
    if (!newName || !newBalance) return;

    const newAccount = {
      id: Date.now(), // 간단히 고유 ID 생성
      name: newName,
      balance: Number(newBalance),
      number: Math.floor(100000000 + Math.random() * 900000000).toString(), // 랜덤 계좌번호
      status: "active",
    };

    setAccountList([...accountList, newAccount]);
    setNewName("");
    setNewBalance("");
  };

  // ✅ 계좌 해지
  const handleDeleteAccount = (id, name) => {
    const confirmDelete = window.confirm(`${name} 계좌를 해지하시겠습니까?`);
    if (confirmDelete) {
      setAccountList(accountList.filter((acc) => acc.id !== id));
      alert("계좌가 해지되었습니다.");
    }
  };

  if (!accountList || accountList.length === 0)
    return <p>계좌가 없습니다.</p>;

  return (
    <div>
      <h3>계좌 목록</h3>
      <ul className="account-list">
        {accountList.map((acc) => (
          <li key={acc.id}>
            <Link to={`/detail/${acc.id}`}>
              {acc.name} - 잔액: {acc.balance}원
            </Link>
            {" "}
            <button
              onClick={() => handleDeleteAccount(acc.id, acc.name)}
              style={{ marginLeft: "10px", background: "red", color: "white", border: "none" }}
            >
              해지
            </button>
          </li>
        ))}
      </ul>

      <div className="add-account">
        <h4>새 계좌 가입</h4>
        <input
          type="text"
          placeholder="계좌 이름"
          value={newName}
          className="form-controls" 
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="number"
          placeholder="초기 잔액"
          value={newBalance}
          className="form-controls" 
          onChange={(e) => setNewBalance(e.target.value)}
        />
        <div className="btn-group">
          <button className="btn primary" onClick={handleAddAccount}>
            추가
          </button>
        </div>
      </div>
    </div>
  );
}

export default AccountList;
