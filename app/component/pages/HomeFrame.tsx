import Image from "next/image";

/** The home page's fixed cinematic backdrop and content wrapper. Used by the English home layout and by /hy and /fa. */
export default function HomeFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Cinematic fixed backdrop */}
      <div className="w-full fixed h-screen -z-30 top-0 overflow-hidden fx-grain">
        <Image
          src="/assets/background.jpeg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          quality={60}
          priority
          className="fx-kenburns object-cover"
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
