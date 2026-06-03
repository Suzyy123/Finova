import React from "react";
import heroImage from "../../assets/authentication.png";

const Home = () => {
  return (
    <div className="w-full bg-gray-50 text-gray-800 overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[calc(100vh-96px)] flex items-center">
        {/* background blobs */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-violet-300 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-300 rounded-full blur-3xl opacity-20" />

        <div className="relative max-w-[1240px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              AI-Powered Financial Intelligence for
              <span className="text-violet-500"> Supermarkets</span>
            </h1>

            <p className="text-lg text-gray-600 max-w-xl">
              Finova transforms complex financial data into simple insights,
              helping supermarket owners make smarter decisions with confidence.
            </p>

            <div className="flex gap-6">
              <div className="p-4 bg-white rounded-2xl shadow-md">
                <p className="text-2xl font-bold text-violet-500">90%</p>
                <p className="text-sm text-gray-500">Better Insights</p>
              </div>
              <div className="p-4 bg-white rounded-2xl shadow-md">
                <p className="text-2xl font-bold text-violet-500">AI</p>
                <p className="text-sm text-gray-500">Driven Analysis</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-96 h-96 rounded-full border-4 border-dashed border-violet-300 animate-spinSlow" />
            <img
              src={heroImage}
              alt="Finova"
              className="relative w-[420px] animate-float"
            />
          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            Why Choose Finova
          </h2>
          <p className="text-center text-gray-600 mb-16">
            Designed around real supermarket financial challenges
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            <Feature
              title="Expense Tracking"
              desc="Monitor daily expenses and identify cost-saving opportunities."
            />
            <Feature
              title="Cash Flow Control"
              desc="Understand income and spending patterns in real time."
            />
            <Feature
              title="Profit Forecasting"
              desc="AI-powered predictions for smarter future planning."
            />
            <Feature
              title="Smart Dashboards"
              desc="Visual reports designed for non-technical users."
            />
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1240px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-20">
            How Finova Works
          </h2>

          <div className="relative grid md:grid-cols-3 gap-16">
            <Step number="01" title="Data Input">
              Users enter sales, expenses, and operational data.
            </Step>
            <Step number="02" title="AI Processing">
              Finova analyzes trends using intelligent models.
            </Step>
            <Step number="03" title="Insights">
              Dashboards and forecasts guide business decisions.
            </Step>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-[1000px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-4xl font-bold mb-6">About Finova</h2>
            <p className="text-gray-600 mb-4">
              Supermarkets often rely on manual records and lack access to
              advanced financial insights. Finova was created to bridge this
              gap by combining AI technology with simple, user-friendly design.
            </p>
            <p className="text-gray-600">
              The system is built using primary research, surveys, and industry
              analysis to ensure practical real-world impact.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Stat value="13+" label="Survey Questions" />
            <Stat value="AI" label="Driven Insights" />
            <Stat value="24/7" label="Monitoring" />
            <Stat value="100%" label="User Focused" />
          </div>

        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="py-24 bg-violet-600 text-white">
        <div className="max-w-[900px] mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl font-bold">Contact Finova</h2>
          <p className="text-lg opacity-90">
            Questions, feedback, or collaboration inquiries are always welcome.
          </p>

          <div className="flex flex-col gap-2">
            <p>Email: support@finova.com</p>
            <p>Phone: +977-98XXXXXXXX</p>
            <p>Location: Nepal</p>
          </div>
        </div>
      </section>

    </div>
  );
};

/* ===== Reusable Components ===== */

const Feature = ({ title, desc }) => (
  <div className="p-6 bg-gray-50 border border-gray-100 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition">
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

const Step = ({ number, title, children }) => (
  <div className="p-8 bg-white rounded-3xl border border-gray-100 text-center shadow-md hover:shadow-xl transition">
    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-violet-500 text-white font-bold">
      {number}
    </div>
    <h3 className="text-xl font-semibold mb-3">{title}</h3>
    <p className="text-gray-600">{children}</p>
  </div>
);

const Stat = ({ value, label }) => (
  <div className="p-6 bg-gray-50 rounded-2xl text-center border border-gray-100">
    <p className="text-3xl font-bold text-violet-500">{value}</p>
    <p className="text-gray-600">{label}</p>
  </div>
);

export default Home;
