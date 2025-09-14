
export enum Screen {
  DASHBOARD,
  MORE_MENU,
  PROJECTS_FLOW,
  SPONSORSHIPS_FLOW,
  BASKET,
}

export interface BasketItem {
  id: string;
  name: string;
  type: 'project' | 'sponsorship';
  amount: number;
}

export interface ProjectType {
  id: string;
  name: string;
  icon: JSX.Element;
}

export interface Country {
  id: string;
  name: string;
  flag: string; // Using image urls for flags
}

export interface SponsorshipType {
  id: string;
  name: string;
  icon: JSX.Element;
}

export interface SponsorshipCase {
    id: string;
    name: string;
    dob: string;
    caseNumber: string;
    nationality: string;
    gender: 'male' | 'female';
}
