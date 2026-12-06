import { LogoTile } from "@/components/logo";

export function SplashView() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-[430px] place-items-center bg-cream">
      <div className="grid size-[212px] place-items-center rounded-[20px] bg-[#faf3df] shadow-[0_0_0_1px_rgba(0,0,0,0.02)]">
        <LogoTile className="size-[180px] animate-[pulse_2s_ease-in-out_infinite]" />
      </div>
    </main>
  );
}
