export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isError?: boolean;
}

export enum AppMode {
  AUTO = 'Otomatik',
  DRAFTER = 'Akademik Yazar',
  VALIDATOR = 'Süpervizör & Test'
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}