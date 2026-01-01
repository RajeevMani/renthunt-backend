import api from './apiClient';

// 🔐 Admin: get all users
export const getUsers = () => {
  return api.get('/admin/users');
};

// 📂 Admin: get uploads of a user
export const getUserUploads = (userId: string) => {
  return api.get(`/admin/users/${userId}/tolet`);
};

// ✅❌ Admin: approve / reject upload
export const updateUploadStatus = (
  id: string,
  data: { status: 'approved' | 'rejected'; rejectionReason?: string }
) => {
  return api.patch(`/admin/tolet/${id}/status`, data);
};
