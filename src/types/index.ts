export interface User {
  _id: string;
  email: string;
  role: string;
}

export interface Upload {
  _id: string;
  status: string;
  rejectionReason?: string;
}
