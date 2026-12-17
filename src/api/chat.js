import api from './axios';

export const sendChatMessage = (message, history = [], token = '') =>
  api.post(
    '/api/chat',
    { message, history },
    token ? { headers: { Authorization: `Bearer ${token}` } } : undefined
  );
