import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AccountList from './components/AccountList';
import AccountForm from './components/AccountForm';
import AccountDetail from './components/AccountDetail';

function Home() {
  return (
    <div>
      <h2>AWS 3-Tier 아키텍처 데모 애플리케이션</h2>
      <Link to="/accounts">계좌 관리 →</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">홈</Link>{' | '}
        <Link to="/accounts">계좌 목록</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/accounts" element={<AccountList />} />
          <Route path="/accounts/new" element={<AccountForm />} />
          <Route path="/accounts/:id" element={<AccountDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
