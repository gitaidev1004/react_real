import axios from "axios";
import accountsData from "./accounts.json"; // 로컬 JSON import

const API_BASE = "https://api.mock.gtbank.com"; // 가상의 GTBank API

// 계좌 목록 조회
export const fetchAccounts = async () => {
  try {
    const res = await axios.get(`${API_BASE}/accounts`);
    return res.data;
  } catch (err) {
    console.warn("API 실패 → 로컬 accounts.json 사용");
    return accountsData; // 전체 계좌 목록 반환
  }
};

// 계좌 상세 조회
export const fetchAccountDetail = async (id) => {
  try {
    const res = await axios.get(`${API_BASE}/accounts/${id}`);
    return res.data;
  } catch (err) {
    console.warn("API 실패 → 로컬 accounts.json 사용");
    const account = accountsData.find((acc) => acc.id === Number(id));
    return account || null;
  }
};