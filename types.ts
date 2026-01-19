
export interface Therapist {
  id: string;
  name: string;
  age: number;
  height: number;
  bust: string;
  waist: number;
  hip: number;
  catchphrase: string;
  description: string;
  image: string;
  isNew: boolean;
  isPopular: boolean;
  isWorkingToday: boolean;
  tags: string[];
}

export interface Course {
  id: string;
  name: string;
  duration: number; // minutes
  price: number;
  description: string;
}

export interface ScheduleItem {
  therapistId: string;
  date: string; // YYYY-MM-DD
  slots: {
    time: string; // HH:mm
    isAvailable: boolean;
  }[];
}

export interface Review {
  id: string;
  therapistId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Diary' | 'News' | 'Campaign';
  date: string;
  content: string;
  image?: string;
  therapistId?: string;
}
