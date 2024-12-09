import { GetServerSideProps } from "next";
import React from "react";

//Example page 2 Component
const ExamplePage = () => {
  return <div>ExamplePage</div>;
};

export default ExamplePage;

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      metadata: {
        title: "Page Example | Example",
        description:
          "This is an example of a page with metadata that is fetched from the server.",
        url: "https://example.com/page",
      },
    },
  };
};
