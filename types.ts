
export interface Benefit {
  title: string;
  description: string;
  imageUrl: string;
  fallbackUrl: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface AdminStats {
  totalClicks: number;
}
