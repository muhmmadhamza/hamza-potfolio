"use client";

import { useState } from "react";
import Stepper from "./Stepper";
import Step1Personal from "./Step1Personal";
import Step2BoatBudget from "./Step2BoatBudget";
import Step3Financial from "./Step3Financial";
import Step4Review from "./Step4Review";
import Step5Success from "./Step5Success";

import HeroSection from "@/components/Hero";
import CategoryCards from "@/components/CategoryCards";
import FeaturedBoats from "@/components/FeaturedBoats";
import FeaturedBrands from "@/components/FeaturedBrands";
import BoatAccordion from "@/components/BoatAccordion";

import Testimonials from "@/components/Testimonials";
import WhyBuyBoats from "@/components/WhyBuyBoats";
import LatestBlogs from "@/components/LatestBlogs";
import Link from "next/link";
import BoatCategories from "@/components/Categoryfinance";

export default function FinancingPage() {
  const [step, setStep] = useState(0); // 0 = homepage

  const startFinancing = () => setStep(1);
  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  return (
    <div>
      {/* Homepage content */}
      {step === 0 && (
        <>
          <div className=" bg-[#1f3a75] text-white relative overflow-hidden">
            <div className=" max-w-5xl lg:max-w-7xl mx-auto px-6 py-15">
              <h1 className="text-xl fw-semibold">
                <Link href="/" className="hover:underline">
                  Finance
                </Link>
              </h1>

              {/* Breadcrumb */}
              <p className="text-sm text-blue-200 mt-4">
                <Link href="/finance" className="hover:underline">
                  Finance
                </Link> <span className="mx-2">-</span> Latest Blogs   {" "}
                {/* <span className="mx-2">›</span> Saved Boats */}
              </p>

            </div>
            <img
              src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/Frame-2.png"
              alt="Boat"
              className="absolute right-0 -bottom-10 w-80 object-contain pointer-events-none"
            />
          </div>
          <div className="max-w-5xl lg:max-w-7xl mx-auto text-start mb-10 mt-14">
            <img
              src="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
              alt="h"
              className="mb-0"
            />
            <h2 className="text-2xl lg:text-[40px] fw-semibold text-black">
              Latest News and Blogs
            </h2>
            <p className="text-[18px] fw-light text-[#373D49] mt-2">
              Discover the perfect boat for your next adventure
            </p>
          </div>

          < BoatCategories



          />
          <WhyBuyBoats
    imgSrc="https://autoplai.s3.us-east-2.amazonaws.com/1780345793986-Frame (3).png"
        icon="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
            title="Get Pre-Approved"
            className="hidden"
            startFinancing={startFinancing}
            description="See your financing options and estimate payments before contacting a dealer."
            primaryHeading="Get Pre-Approved for Financing"
            primarydisc="Apply for Finance"
          />
          <LatestBlogs />
          <BoatAccordion />
        </>
      )}

      {/* Financing form */}
      {step > 0 && (
        <div className="w-full min-h-screen bg-[#1E3A8A] flex items-center justify-center px-4 py-5">
          <div className="w-full max-w-7xl">
            {step <= 4 && (
              <div className="text-center text-white mb-6">
                <img
                  src="https://rbcarcompanysouthbend.com/wp-content/uploads/2026/02/yatch-svgrepo-com-1-1-1.svg"
                  alt="logo"
                  className="mx-auto mb-2"
                />
                <h1 className="text-2xl fw-semibold">
                  Apply for Financing
                </h1>
              </div>
            )}

            {step <= 4 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <Stepper step={step} back={back} />

                {step === 1 && <Step1Personal next={next} />}
                {step === 2 && <Step2BoatBudget next={next} back={back} />}
                {step === 3 && <Step3Financial next={next} back={back} />}
                {step === 4 && <Step4Review back={back} next={next} />}
              </div>
            )}

            {step === 5 && <Step5Success />}
          </div>
        </div>
      )}
    </div>
  );
}
