import Image from "next/image";
import ScrollEffects from "../component/motion/ScrollEffects";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ScrollEffects />

      {/* Cinematic fixed backdrop */}
      <div className="w-full fixed h-screen -z-30 top-0 overflow-hidden fx-grain">
        <Image
          src="/assets/background.jpeg"
          alt="Nofeh Code Studio"
          className="fx-kenburns absolute inset-0 w-full h-full object-cover"
          width={0}
          height={0}
          sizes="100vw"
          priority
        />
        {/* Grade + vignette */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75)_100%)]" />
        {/* Drifting light orbs */}
        <div className="fx-orb fx-orb-a left-[8%] top-[18%] h-[38vw] w-[38vw] max-h-[520px] max-w-[520px] bg-[#209EBB]/35" />
        <div className="fx-orb fx-orb-b right-[6%] bottom-[10%] h-[34vw] w-[34vw] max-h-[460px] max-w-[460px] bg-[#fc8500]/25" />
      </div>

      <div className="w-full z-10">{children}</div>
    </>
  );
}
