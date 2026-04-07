import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { accountApi, transactionApi } from '../api/financeApi';
import TransactionForm from './TransactionForm';

export default function AccountDetail() {
  const { id } = useParams();
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [acc, txs] = await Promise.all([
        accountApi.getById(id),
        transactionApi.getByAccount(id),
      ]);
      setAccount(acc);
      setTransactions(txs);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { loadData(); }, [loadData]);

  if (loading) return <p>로딩 중...</p>;
  if (error && !account) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <Link to="/accounts">← 목록으로</Link>
      <h2>계좌 상세</h2>
      {account && (
        <div>
          <p>계좌번호: {account.accountNumber}</p>
          <p>소유자명: {account.ownerName}</p>
          <p>잔액: {Number(account.balance).toLocaleString()}원</p>
        </div>
      )}

      <TransactionForm accountId={id} onSuccess={loadData} />

      <h3>거래내역</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {transactions.length === 0 ? (
        <p>거래내역이 없습니다.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>유형</th>
              <th>금액</th>
              <th>거래 후 잔액</th>
              <th>설명</th>
              <th>일시</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{tx.type === 'DEPOSIT' ? '입금' : '출금'}</td>
                <td>{Number(tx.amount).toLocaleString()}원</td>
                <td>{Number(tx.balanceAfter).toLocaleString()}원</td>
                <td>{tx.description || '-'}</td>
                <td>{new Date(tx.transactionDate).toLocaleString('ko-KR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
