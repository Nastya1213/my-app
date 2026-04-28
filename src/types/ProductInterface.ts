
export default interface ProductInterface {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: number;
  remains: number;
  is_available: boolean;
  image_url: string;
  additional_images: any | null;
  popularity_score: number | null;
  created_at: string;   
  updated_at: string | null;
  category?: {
    id: number;
    name: string;
  };
}
