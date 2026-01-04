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

      {/* Features Section */}
      <section className="relative bg-black py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 huly-gradient-text">
              Comprehensive GRC Automation
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Streamline your governance, risk, and compliance workflows with
              our powerful platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="feature-card group">
              <div className="h-12 w-12 rounded-xl bg-[#8AC400]/10 flex items-center justify-center mb-4 group-hover:bg-[#8AC400]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#8AC400]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Risk Assessment
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Identify, evaluate, and prioritize risks with automated
                assessment workflows and real-time monitoring
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card group">
              <div className="h-12 w-12 rounded-xl bg-[#8AC400]/10 flex items-center justify-center mb-4 group-hover:bg-[#8AC400]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#8AC400]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Compliance Management
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Stay compliant with multiple frameworks including SOC 2, ISO
                27001, GDPR, and HIPAA
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card group">
              <div className="h-12 w-12 rounded-xl bg-[#8AC400]/10 flex items-center justify-center mb-4 group-hover:bg-[#8AC400]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#8AC400]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Policy Automation
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Create, distribute, and track policy acknowledgments with
                automated workflows and reminders
              </p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card group">
              <div className="h-12 w-12 rounded-xl bg-[#8AC400]/10 flex items-center justify-center mb-4 group-hover:bg-[#8AC400]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#8AC400]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Real-Time Reporting
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Generate comprehensive reports with live dashboards and
                customizable analytics
              </p>
            </div>

            {/* Feature 5 */}
            <div className="feature-card group">
              <div className="h-12 w-12 rounded-xl bg-[#8AC400]/10 flex items-center justify-center mb-4 group-hover:bg-[#8AC400]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#8AC400]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Control Monitoring
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Track and monitor internal controls with automated testing and
                continuous validation
              </p>
            </div>

            {/* Feature 6 */}
            <div className="feature-card group">
              <div className="h-12 w-12 rounded-xl bg-[#8AC400]/10 flex items-center justify-center mb-4 group-hover:bg-[#8AC400]/20 transition-colors">
                <svg
                  className="w-6 h-6 text-[#8AC400]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Team Collaboration
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Enable seamless collaboration with role-based access, task
                assignments, and audit trails
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative bg-black py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="text-center p-8">
              <div className="h-20 w-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#8AC400]/20 to-[#8AC400]/5 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#8AC400]/10 rounded-2xl blur-xl"></div>
                <svg
                  className="w-10 h-10 text-[#8AC400] relative z-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">80% Faster</h3>
              <p className="text-white/50 leading-relaxed">
                Reduce time spent on compliance tasks with automated workflows
                and intelligent automation
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="text-center p-8">
              <div className="h-20 w-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#8AC400]/20 to-[#8AC400]/5 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#8AC400]/10 rounded-2xl blur-xl"></div>
                <svg
                  className="w-10 h-10 text-[#8AC400] relative z-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                100% Secure
              </h3>
              <p className="text-white/50 leading-relaxed">
                Enterprise-grade security with SOC 2 Type II certification and
                end-to-end encryption
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="text-center p-8">
              <div className="h-20 w-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#8AC400]/20 to-[#8AC400]/5 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#8AC400]/10 rounded-2xl blur-xl"></div>
                <svg
                  className="w-10 h-10 text-[#8AC400] relative z-10"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Real-Time Insights
              </h3>
              <p className="text-white/50 leading-relaxed">
                Make informed decisions with live dashboards and comprehensive
                analytics
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Frameworks Section */}
      <section className="relative bg-black py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 huly-gradient-text">
              Compliance Made Simple
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Support for major compliance frameworks and security standards
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Framework Badges */}
            {[
              "SOC 2",
              "ISO 27001",
              "GDPR",
              "HIPAA",
              "PCI DSS",
              "NIST",
              "CCPA",
              "FedRAMP",
            ].map((framework) => (
              <div key={framework} className="compliance-badge group">
                <div className="text-center">
                  <div className="h-16 w-16 mx-auto mb-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:border-[#8AC400]/30 transition-all">
                    <span className="text-2xl font-bold text-white/80 group-hover:text-[#8AC400] transition-colors">
                      {framework.charAt(0)}
                    </span>
                  </div>
                  <p className="text-white/70 font-semibold text-sm">
                    {framework}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative bg-black py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Stat 1 */}
            <div className="text-center stat-card">
              <div className="text-5xl md:text-6xl font-bold text-[#8AC400] mb-2">
                500+
              </div>
              <p className="text-white/50 text-sm uppercase tracking-wider">
                Companies Trust Us
              </p>
            </div>

            {/* Stat 2 */}
            <div className="text-center stat-card">
              <div className="text-5xl md:text-6xl font-bold text-[#8AC400] mb-2">
                99.9%
              </div>
              <p className="text-white/50 text-sm uppercase tracking-wider">
                Uptime SLA
              </p>
            </div>

            {/* Stat 3 */}
            <div className="text-center stat-card">
              <div className="text-5xl md:text-6xl font-bold text-[#8AC400] mb-2">
                50K+
              </div>
              <p className="text-white/50 text-sm uppercase tracking-wider">
                Compliance Checks
              </p>
            </div>

            {/* Stat 4 */}
            <div className="text-center stat-card">
              <div className="text-5xl md:text-6xl font-bold text-[#8AC400] mb-2">
                24/7
              </div>
              <p className="text-white/50 text-sm uppercase tracking-wider">
                Expert Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative bg-black py-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#8AC400]/20 via-[#8AC400]/10 to-[#8AC400]/20 blur-3xl"></div>
            <div className="relative bg-white/5 border border-white/10 rounded-3xl p-12 backdrop-blur-sm">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 huly-gradient-text">
                Ready to Transform Your GRC Program?
              </h2>
              <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
                Join hundreds of companies automating their compliance and risk
                management with CyberArrow
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="huly-button-glow flex items-center gap-2 group">
                  Start Free Trial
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
                <button className="px-6 py-3 text-white font-semibold border border-white/20 rounded-full hover:bg-white/10 transition-all">
                  Schedule a Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black border-t border-white/10 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <h4 className="text-white font-bold text-lg mb-4">CyberArrow</h4>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                Automate your GRC program with intelligent workflows and
                real-time monitoring.
              </p>
              <div className="flex gap-3">
                {/* Social Icons */}
                <a
                  href="#"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#8AC400]/30 transition-all"
                >
                  <svg
                    className="w-4 h-4 text-white/70"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#8AC400]/30 transition-all"
                >
                  <svg
                    className="w-4 h-4 text-white/70"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#8AC400]/30 transition-all"
                >
                  <svg
                    className="w-4 h-4 text-white/70"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="footer-link">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Integrations
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Security
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="footer-link">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="footer-link">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/40 text-sm">
              © 2026 CyberArrow. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
