import React from "react";
import Head from "next/head";
import { IMetadata, MetadataProviderProps } from "@/types/metadata";

const baseUrl = "";

const defaultMetadata: IMetadata = {
  title: "CopyTrading - Copy the best traders",
  description: "",
  keywords: "",
  image: `${baseUrl}` + "?v=" + new Date().getTime(),
  creator: "@", // Twitter handle
  site_name: "", // Website name
  type: "website",
  url: baseUrl,
  favicon: "/favicon.ico",
  twitterCard: "summary_large_image",
};

const MetadataProvider: React.FC<MetadataProviderProps> = ({
  children,
  newMetadata,
}) => {
  const metadata = { ...defaultMetadata, ...newMetadata };

  return (
    <>
      <Head>
        {/* Basic Meta Tags */}
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={metadata.favicon} />
        <link rel="canonical" href={metadata.url} />

        {/* Open Graph Meta Tags */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content={metadata.url} />
        <meta property="og:type" content={metadata.type} />
        <meta property="og:image" content={metadata.image} />
        <meta property="og:site_name" content={metadata.site_name} />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content={metadata.twitterCard} />
        <meta name="twitter:site" content={metadata.creator} />
        <meta name="twitter:creator" content={metadata.creator} />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={metadata.image} />
      </Head>
      {children}
    </>
  );
};

export default MetadataProvider;
