export interface EnrolledUser {
  id: string;
  name: string;
  enrolledAt: string;
}

export interface AccessLog {
  id: string;
  timestamp: string;
  status: 'Granted' | 'Denied';
  userName: string | null;
  image: string;
}
