import React, { JSX, ReactNode } from "react";
import Head from "next/head";
import Script from "next/script";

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

type MetadataProviderProps = {
  children: ReactNode;
  newMetadata?: IMetadata; // You can pass new metadata to override default
};

// Default metadata to use when no metadata is passed
const defaultMetadata: IMetadata = {
  title: "Dollars App",
  description: "Make money copying the experts",
  keywords:
    "web3, blockchain, cryptocurrency, crypto, bitcoin, ethereum, defi, nft, metaverse, dollars, dollar market, dollar news, dollar trends, dollar insights",
  image: "https://app.dollarsapp.ai/preview.png" + "?v=" + new Date().getTime(),
  creator: "@DollarMarketsPro",
  site_name: "Dollars App",
  type: "website",
  url: "https://app.dollarsapp.ai",
  favicon: "/logo.svg",
  twitterCard: "summary",
};

/**
 * MetadataProvider component is a React functional component that provides metadata
 * for the application. It uses the Head component to set various meta tags for SEO,
 * Open Graph, and Twitter. It also includes Google Analytics script for tracking.
 *
 * @param {MetadataProviderProps} props - The props for the MetadataProvider component.
 * @param {React.ReactNode} props.children - The child components to be rendered within the provider.
 * @param {object} props.newMetadata - The new metadata to be merged with the default metadata.
 *
 * @returns {JSX.Element} The MetadataProvider component with meta tags and Google Analytics script.
 */
const MetadataProvider: React.FC<MetadataProviderProps> = ({
  children,
  newMetadata,
}: MetadataProviderProps): JSX.Element => {
  const metadata = { ...defaultMetadata, ...newMetadata };

  return (
    <>
      <Head>
        {/* Basic Meta Tags */}
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        <meta name="viewport" content="width=320, initial-scale=1" />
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
      {/* Google Analytics */}
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-965JBYETWG"
      ></Script>
      <Script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-965JBYETWG');
          `,
        }}
      />
      {children}
    </>
  );
};

export default MetadataProvider;
