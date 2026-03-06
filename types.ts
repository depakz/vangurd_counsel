export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export enum PracticeArea {
  VentureCapital = 'Venture Capital',
  CrisisLitigation = 'Crisis Litigation',
  IPStrategy = 'IP Strategy',
  RegulatoryDefense = 'Regulatory Defense',
  CorporateEspionage = 'Counter-Espionage'
}

export interface CaseStudy {
  id: string;
  client: string;
  outcome: string;
  category: PracticeArea;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
