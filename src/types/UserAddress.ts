export interface UserAddress {
  id: number;
  user: string;
  address: string;
  entrance?: string | null;
  floor?: string | null;
  apartment?: string | null;
  title?: string | null;
}
