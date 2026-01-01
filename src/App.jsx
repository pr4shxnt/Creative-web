import LaserFlow from "./Hero";
import Navbar from "./components/Navbar";
import image from "./assets/background-image.png";
import { useRef } from "react";

export default function App() {
  const revealImgRef = useRef(null);

  return (
    <>
      <div
        className="relative min-h-screen bg-[#000000] overflow-hidden"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const el = revealImgRef.current;
          if (el) {
            el.style.setProperty("--mx", `${x}px`);
            el.style.setProperty("--my", `${y}px`);
          }
        }}
        onMouseLeave={() => {
          const el = revealImgRef.current;
          if (el) {
            el.style.setProperty("--mx", "-9999px");
            el.style.setProperty("--my", "-9999px");
          }
        }}
      >
        <Navbar />

        {/* Hero Section */}
        <div className="relative max-w-7xl mx-auto z-10 pt-48 pb-20 px-8 flex flex-col items-start text-start">
          <h1 className="text-6xl md:text-4xl font-bold tracking-tight mb-6 huly-gradient-text max-w-3xl leading-[1.1]">
            Automate your Governance, Risk, and Compliance (GRC) program
          </h1>
          <p className="text-lg text-white/50 max-w-xl mb-12 leading-relaxed">
            Enhance your organization's resilience by automating risk
            assessments, compliance, and internal control monitoring.
          </p>

          <button className="huly-button-glow flex items-center gap-2 group">
            Book a demo
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Background Beam Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <LaserFlow
            horizontalBeamOffset={0.19}
            verticalBeamOffset={0.015}
            horizontalSizing={0.27}
            verticalSizing={2}
            wispDensity={5}
            wispSpeed={13}
            wispIntensity={20}
            fogIntensity={1}
            fogScale={0.9}
            fogFallSpeed={2}
            falloffStart={1.29}
            color="#8AC400"
          />
        </div>

        {/* Background Reveal Image */}
        <img
          ref={revealImgRef}
          src={image}
          alt="Reveal effect"
          style={{
            position: "absolute",
            width: "100%",
            height: "70%",
            objectFit: "contain",
            top: "0",
            zIndex: 5,
            mixBlendMode: "lighten",
            opacity: 0.3,
            pointerEvents: "none",
            "--mx": "-9999px",
            "--my": "-9999px",
            WebkitMaskImage:
              "radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)",
            maskImage:
              "radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        />

        {/* Dashboard Preview Section */}
        <div className="relative z-20 px-8 mt-28 max-w-7xl mx-auto">
          <div className="dashboard-glow-v rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden shadow-2xl">
            <div className="aspect-[16/9] w-full bg-gradient-to-br from-[#111] to-[#000] p-8 flex flex-col gap-6">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/50 text-sm">Last updated:</span>
                  <span className="h-4 w-32 bg-white/10 rounded" />
                </div>
              </div>

              {/* Main Content */}
              <div className="flex gap-8 flex-1">
                {/* Sidebar / Metrics */}
                <div className="w-48 flex flex-col gap-6">
                  {/* Total Users */}
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col gap-1">
                    <span className="text-white/50 text-sm">Total Users</span>
                    <span className="text-white text-xl font-semibold">
                      12,450
                    </span>
                    <div className="h-1 bg-green-500 rounded mt-2 w-3/4" />
                  </div>

                  {/* Active Users */}
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col gap-1">
                    <span className="text-white/50 text-sm">Active Users</span>
                    <span className="text-white text-xl font-semibold">
                      1,245
                    </span>
                    <div className="h-1 bg-blue-500 rounded mt-2 w-2/3" />
                  </div>

                  {/* New Signups */}
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col gap-1">
                    <span className="text-white/50 text-sm">New Signups</span>
                    <span className="text-white text-xl font-semibold">
                      320
                    </span>
                    <div className="h-1 bg-yellow-500 rounded mt-2 w-1/2" />
                  </div>

                  {/* Pending Tasks */}
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col gap-1">
                    <span className="text-white/50 text-sm">Pending Tasks</span>
                    <span className="text-white text-xl font-semibold">18</span>
                    <div className="h-1 bg-red-500 rounded mt-2 w-1/3" />
                  </div>
                </div>

                {/* Dashboard Panels */}
                <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-6 flex flex-col gap-6">
                  {/* Header */}
                  <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                    <h5 className="text-white text-sm font-medium">Overview</h5>
                  </div>

                  {/* Subtitle */}
                  <p className="text-white/50 text-xs mb-4">
                    Key metrics of your system performance and user activity.
                  </p>

                  {/* Panels Grid */}
                  <div className="grid grid-cols-3 gap-4 flex-1">
                    {/* Risk Assessment */}
                    <div className="h-28 bg-white/5 rounded-xl border border-white/10 p-4 flex flex-col justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-yellow-500 rounded-full" />
                        <h4 className="text-white font-semibold text-sm">
                          Risk
                        </h4>
                      </div>
                      <p className="text-white/50 text-xs mt-1">
                        Medium Alerts
                      </p>
                    </div>

                    {/* Active Users */}
                    <div className="h-28 bg-white/5 rounded-xl border border-white/10 p-4 flex flex-col justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-blue-500 rounded-full" />
                        <h4 className="text-white font-semibold text-sm">
                          Active Users
                        </h4>
                      </div>
                      <p className="text-white/50 text-xs mt-1">1,245 online</p>
                    </div>

                    {/* Server Status */}
                    <div className="h-28 bg-white/5 rounded-xl border border-white/10 p-4 flex flex-col justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-green-500 rounded-full" />
                        <h4 className="text-white font-semibold text-sm">
                          Server
                        </h4>
                      </div>
                      <p className="text-white/50 text-xs mt-1">Operational</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent z-30 pointer-events-none" />
      </div>
      <div className="w-full h-screen z-40"></div>
    </>
  );
}
