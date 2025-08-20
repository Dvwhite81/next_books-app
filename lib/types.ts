export type VolumeInfoType = {
  title?: string;
  subtitle?: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  description?: string;
  pageCount?: number;
  categories?: string[];
  imageLinks?: {
    smallThumbnail: string;
    thumbnail: string;
  };
};

export type BookResultType = {
  id: string;
  volumeInfo: VolumeInfoType;
};
