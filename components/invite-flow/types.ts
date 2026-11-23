export type FlowStep =
  | 'preparing'
  | 'session-check'
  | 'working'
  | 'invitation'
  | 'google'
  | 'outlook'
  | 'office365'
  | 'yahoo'
  | 'aol';

export type ProviderType = 'gmail' | 'outlook' | 'office365' | 'yahoo' | 'aol';

export interface FlowState {
  currentStep: FlowStep;
  selectedProvider: ProviderType | null;
  enteredEmail: string;
  isWorking: boolean;
  viewMode: 'responsive' | 'mobile-frame';
  googleTheme: 'dark' | 'light';
}
