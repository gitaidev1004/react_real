import React, { useState } from "react";
import { createFakeJWT } from "../utils/jwt.js";

export default function LoginForm({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // public/users.json에서 사용자 정보 로드
      const res = await fetch("/users.json");
      const users = await res.json();

      // 입력값과 매칭되는 사용자 찾기
      const user = users.find(
        (u) => u.username === username && u.password === password
      );

      if (!user) {
        setError("아이디 또는 비밀번호가 올바르지 않습니다.");
        return;
      }

      // 로그인 성공 → JWT 생성 (payload에 user 정보 포함)
      const token = createFakeJWT({ id: user.id, name: user.name, username: user.username });
      onSuccess({ token });
    } catch (err) {
      console.error(err);
      setError("로그인 처리 중 오류가 발생했습니다.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="아이디"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="비밀번호"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">로그인</button>
      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
    </form>
  );
}
