import { GetStaticPaths, GetStaticProps } from "next";
import { useRouter } from "next/router";
import Head from "next/head";
import { PolicyContent } from "@/types/policy";
import { POLICY_CONTENT } from "@/components/Policies/policyContent";
import { PolicyComponent } from "@/components/Policies/PolicyComponent";

interface PolicyPageProps {
  policyData: PolicyContent;
}

export default function PolicyPage({ policyData }: PolicyPageProps) {
  const router = useRouter();

  const handleAccept = () => {
    // Implement acceptance logic here
    console.log("Policy accepted");
    router.push("/");
  };

  const handleDecline = () => {
    // Implement decline logic here 
    console.log("Policy declined");
    router.push("/");
  };

  return (
    <>
      <Head>
        <title>{policyData.title} | Dollars App</title>
        <meta
          name="description"
          content={`${policyData.title} for Dollars App`}
        />
      </Head>
      <PolicyComponent
        {...policyData}
        onAccept={handleAccept}
        onDecline={handleDecline}
      />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(POLICY_CONTENT).map((type) => ({
    params: { type },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PolicyPageProps> = async ({
  params,
}) => {
  const type = params?.type as string;
  const policyData = POLICY_CONTENT[type];

  if (!policyData) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      policyData,
    },
  };
};
