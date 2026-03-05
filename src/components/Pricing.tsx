import React from "react";
import { HiCheck } from "react-icons/hi";

const pricingPlans = [
  {
    name: "Basic",
    price: "$49",
    highlighted: false,
    features: [
      "Custom Website Design",
      "Responsive Layout",
      "Basic SEO Setup",
      "Email Support",
      "3 Revisions",
      "1 Month Maintenance",
    ],
  },
  {
    name: "Pro",
    price: "$99",
    highlighted: true,
    features: [
      "Everything in Basic",
      "Advanced UI/UX Design",
      "Performance Optimization",
      "Priority Support",
      "Unlimited Revisions",
      "3 Months Maintenance",
    ],
  },
  {
    name: "Enterprise",
    price: "$199",
    highlighted: false,
    features: [
      "Everything in Pro",
      "Custom Web Application",
      "Dedicated Team",
      "24/7 Support",
      "Unlimited Revisions",
      "12 Months Maintenance",
    ],
  },
];

const Pricing: React.FC = () => {
  return (
    <section className="py-20">
      {/* Container */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8">
        
        {/* Wrapper */}
        <div className="flex flex-col gap-20">
          
          {/* Heading Wrapper */}
          <div className="flex flex-col items-center gap-8">
            <h2 className="text-3xl md:text-4xl leading-[1.1] font-bold">
              CHOOSE YOUR PLAN
            </h2>
            <p className="text-gray-400 md:text-lg text-sm leading-[1.1]">
              Consign offers a number of pricing plans to help you find one that fits your business needs best.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`
                  flex flex-col items-start justify-center gap-8
                  px-8 py-8
                  transition-all duration-300 rounded-md
                  ${
                    plan.highlighted
                      ? "bg-[#FAD007] text-black"
                      : "bg-white text-black"
                  }
                `}
              >
                {/* Plan Name */}
                <h3 className="text-3xl font-semibold">
                  {plan.name}
                </h3>

                {/* Price */}
                <p className="text-6xl font-bold">
                  {plan.price}
                  <span className="text-base font-medium"> / month</span>
                </p>

                {/* Button */}
                <button
                  className={`
                    w-full py-3
                    font-semibold
                    transition-all duration-300
                    ${
                      plan.highlighted
                        ? "bg-black text-white hover:opacity-80"
                        : "bg-[#FAD007] text-black hover:opacity-80"
                    }
                  `}
                >
                  Get Started
                </button>

                {/* Features */}
                <ul className="flex flex-col gap-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <HiCheck className="bg-black text-white text-lg rounded-full p-1" />
                      <span className="text-[1rem] leading-[1.4]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;