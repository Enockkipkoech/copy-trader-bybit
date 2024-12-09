import { ReactNode } from "react";

// Metadata type
export type IMetadata = {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  creator?: string;
  site_name?: string;
  type?: string;
  url?: string;
  favicon?: string;
  twitterCard?: string;
};

// Metadata provider props
export type MetadataProviderProps = {
  children: ReactNode;
  newMetadata?: IMetadata; // You can pass new metadata to override default
};
