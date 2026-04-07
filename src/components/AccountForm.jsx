import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { accountApi } from '../api/financeApi';

export default function AccountForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ accountNumber: '', ownerName: '', initialBalance: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await accountApi.create({
        accountNumber: form.accountNumber,
        ownerName: form.ownerName,
        initialBalance: Number(form.initialBalance) || 0,
      });
      navigate('/accounts');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2>새 계좌 등록</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="accountNumber">계좌번호</label>
          <input id="accountNumber" name="accountNumber" value={form.accountNumber} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="ownerName">소유자명</label>
          <input id="ownerName" name="ownerName" value={form.ownerName} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="initialBalance">초기 잔액</label>
          <input id="initialBalance" name="initialBalance" type="number" step="0.01" min="0" value={form.initialBalance} onChange={handleChange} />
        </div>
        <button type="submit" disabled={submitting}>{submitting ? '등록 중...' : '등록'}</button>
      </form>
    </div>
  );
}
