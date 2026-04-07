import React, { useState } from 'react';
import { transactionApi } from '../api/financeApi';

export default function TransactionForm({ accountId, onSuccess }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleTransaction = async (type) => {
    setError('');
    setSubmitting(true);
    try {
      const data = { amount: Number(amount), description };
      if (type === 'deposit') {
        await transactionApi.deposit(accountId, data);
      } else {
        await transactionApi.withdraw(accountId, data);
      }
      setAmount('');
      setDescription('');
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3>입금 / 출금</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div>
        <label htmlFor="txAmount">금액</label>
        <input id="txAmount" type="number" step="0.01" min="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      </div>
      <div>
        <label htmlFor="txDescription">설명</label>
        <input id="txDescription" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <button onClick={() => handleTransaction('deposit')} disabled={submitting || !amount}>입금</button>
      <button onClick={() => handleTransaction('withdraw')} disabled={submitting || !amount}>출금</button>
    </div>
  );
}
