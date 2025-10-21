import { SplineSceneBasic } from "@/components/ui/demo";
import { Navbar } from "@/components/ui/navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <SplineSceneBasic />
    </div>
  );
}
