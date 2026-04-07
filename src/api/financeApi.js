const API_BASE = '/api/v1';

// 공통 오류 처리 래퍼 함수
async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || '요청 처리 중 오류가 발생했습니다');
    }
    return response.status === 204 ? null : await response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('서버에 연결할 수 없습니다');
    }
    throw error;
  }
}

// 계좌 API
export const accountApi = {
  getAll: () => apiCall(`${API_BASE}/accounts`),
  getById: (id) => apiCall(`${API_BASE}/accounts/${id}`),
  create: (data) => apiCall(`${API_BASE}/accounts`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiCall(`${API_BASE}/accounts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id) => apiCall(`${API_BASE}/accounts/${id}`, {
    method: 'DELETE',
  }),
};

// 거래내역 API
export const transactionApi = {
  deposit: (accountId, data) => apiCall(`${API_BASE}/accounts/${accountId}/deposit`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  withdraw: (accountId, data) => apiCall(`${API_BASE}/accounts/${accountId}/withdraw`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getByAccount: (accountId) => apiCall(`${API_BASE}/accounts/${accountId}/transactions`),
};
