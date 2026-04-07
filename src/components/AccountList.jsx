import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { accountApi } from '../api/financeApi';

export default function AccountList() {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    accountApi.getAll()
      .then(setAccounts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>로딩 중...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>계좌 목록</h2>
      <Link to="/accounts/new">새 계좌 등록</Link>
      {accounts.length === 0 ? (
        <p>등록된 계좌가 없습니다.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>계좌번호</th>
              <th>소유자명</th>
              <th>잔액</th>
              <th>상세</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.id}>
                <td>{account.accountNumber}</td>
                <td>{account.ownerName}</td>
                <td>{Number(account.balance).toLocaleString()}원</td>
                <td><Link to={`/accounts/${account.id}`}>상세보기</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
