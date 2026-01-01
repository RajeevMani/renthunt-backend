import api from './apiClient';

type SignupPayload = {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin'; // ✅ allow admin
};

export const signup = (data: SignupPayload) =>
  api.post('/auth/signup', data);

export const login = (data: {
  email: string;
  password: string;
}) => api.post('/auth/login', data);
