import { Slider } from "@/components/slider";

const slides = [
  {
    id: "1",
    image: "/circular-icons.svg",
    title: "Make Money Copying Experts",
    text: "You don't need extensive knowledge - just follow and copy Trading Pros",
  },
  {
    id: "2",
    image: "/wallet-card.svg",
    title: "Smart Trading Made Simple Just Copy Experts",
    text: "Let AI and Trading Experts Guide Your Investment, Gain Consitent Returns By Following Realible Strategies Without Complex Market Analysis",
  },
];

export default function OnboardingPage() {
  return <Slider slides={slides} />;
}
