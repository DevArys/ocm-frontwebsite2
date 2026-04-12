export type EggType = 'egg' | 'eggless' | null;

export type DeliveryDateType = 'today' | 'tomorrow' | 'later';

export type TabType = 'description' | 'instructions' | 'delivery';

export type SlotType = {
  date: string;
  time: string;
  type: string;
  price: number;
};
