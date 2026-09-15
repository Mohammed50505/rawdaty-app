export type ScreenType =
  | 'login'
  | 'home'
  | 'homework'
  | 'memorization'
  | 'evaluations'
  | 'attendance'
  | 'teacher';

export type UserRole = 'parent' | 'teacher';

export interface ChildProfile {
  id: string;
  name: string;
  nameEn: string;
  grade: string;
  classroom: string;
  avatarUrl: string;
  isPresent: boolean;
  attendanceTime: string;
  mood: string;
  moodText: string;
  lunchPercent: number;
  napMinutes: number;
  todayHomeworkSummary: string;
  latestRatingSummary: string;
  latestRatingStars: number;
}

export interface Student {
  id: string;
  name: string;
  regNumber: string;
  classroom: string;
  avatarUrl: string;
  status: 'present' | 'absent' | 'late';
  excuseReason?: string;
  hasMedicalExcuse?: boolean;
  todayEvaluated: boolean;
  quranSurah: string;
  quranStatus: string;
  dailyNote: string;
  starRating: number;
  moodText: string;
  moodEmoji: string;
}

export interface SurahItem {
  id: number;
  arabicNumber: string;
  name: string;
  type: string;
  verseCount: number;
  status: 'mastered' | 'in_progress' | 'upcoming';
  statusLabel: string;
  progressPercent?: number;
  ratingStars?: number;
  completedDate?: string;
  audioDuration?: string;
  teacherNote?: string;
  requiredDate?: string;
  audioUrl?: string;
}

export interface HomeworkTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'pending' | 'completed';
  items: string[];
  teacherNote: string;
  teacherName: string;
  hasAttachment?: boolean;
  attachmentName?: string;
  attachmentUrl?: string;
  audioSupported?: boolean;
}

export interface EvaluationCategory {
  id: string;
  titleAr: string;
  titleEn: string;
  description: string;
  iconName: string;
  stars: number;
  maxStars: number;
  ratingBadge: string;
  badgeType: 'excellent' | 'very_good' | 'good';
}

export interface AttendanceDay {
  dayNumber: number;
  dayOfWeek: number; // 0 for Sunday ... 6 for Saturday
  status: 'present' | 'absent' | 'late' | 'weekend' | 'holiday' | 'today';
  note?: string;
  hasExcuse?: boolean;
}
