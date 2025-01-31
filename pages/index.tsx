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
    title: "Smart Trading Made Simple",
    text: "No Complex Analysis Needed, Get Consistent Returns",
  },
  {
    id: "3",
    image: "/trading.svg",
    title: "Grow Your Portfolio",
    text: "Start Any Amount, Scale with Confidence"
  }
];

export default function OnboardingPage() {
  return <Slider slides={slides} />;
}
