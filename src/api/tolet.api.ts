import api from './apiClient';

/**
 * USER APIs
 */

// ✅ Create To-Let post (Cloudinary URL based)
export const createToLet = (data: {
  imageUrl: string;
  latitude: number;
  longitude: number;
  capturedAt: string;
}) => {
  return api.post('/api/tolet', data);
};

// ✅ Get logged-in user's uploads
export const getMyUploads = () => {
  return api.get('/api/tolet/mine');
};

/**
 * ADMIN APIs
 */

// ✅ Get all users
export const getUsers = () => {
  return api.get('/admin/users');
};

// ✅ Get uploads of a specific user
export const getUserUploads = (userId: string) =>
  userId === 'all'
    ? api.get('/admin/tolet')
    : api.get(`/admin/users/${userId}/tolet`);
// ✅ Approve / Reject upload
export const updateStatus = (
  id: string,
  status: "approved" | "rejected",
  rejectionReason?: string
) =>
  api.patch(`/admin/tolet/${id}/status`, {
    status,
    rejectionReason,
  });
