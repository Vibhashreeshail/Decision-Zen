
export interface DecisionItem {
  id: string;
  name: string;
}

export interface DecisionList {
  id: string;
  title: string;
  items: DecisionItem[];
  icon: string;
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  LIST_DETAIL = 'LIST_DETAIL'
}
