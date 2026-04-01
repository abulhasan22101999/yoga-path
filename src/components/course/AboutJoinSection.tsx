"use client";

import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FiUser, FiBriefcase, FiHome, FiActivity } from "react-icons/fi";

export default function AboutJoinSection() {
  return (
    <section className="w-full bg-[#f5f5f5] py-16 px-4">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE + BUTTONS */}
        <div>
          {/* IMAGE */}
          <div className="rounded-2xl overflow-hidden">
            <Image
              src="/assets/new-img/courseabout.png"
              alt="Yoga"
              width={600}
              height={500}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-6 flex-wrap">
            <button className="px-6 py-3 rounded-full text-white 
              bg-[linear-gradient(90deg,#AD46FF_0%,#9333EA_100%)] 
              flex items-center gap-2">
              Enroll Now <FiArrowRight />
            </button>

            <button className="px-6 py-3 rounded-full text-white 
              bg-green-600 flex items-center gap-2">
              Join Trial @ ₹99 <FiArrowRight />
            </button>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>

          {/* TITLE */}
          <h2 className="text-3xl md:text-4xl font-bold leading-snug">
            <span className="text-[#AD46FF]">
              Empowering Holistic Wellness Through
            </span>
            <br />
            <span className="text-green-600">
              Traditional Yoga in Siliguri
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-4 text-gray-600 leading-relaxed">
            Welcome to our Siliguri-based yoga community where tradition meets
            modern wellness. With over a decade of teaching experience, we are
            dedicated to guiding individuals toward healthier bodies and calmer
            minds. Our classes combine classical yoga philosophy, asanas,
            pranayama, and meditation techniques to create a complete wellness
            journey.
          </p>

          <p className="mt-3 text-gray-600 leading-relaxed">
            We believe yoga is not just exercise but a lifestyle that builds
            strength, flexibility, balance, and inner peace.
          </p>

          {/* WHO SHOULD JOIN */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-[#AD46FF]">
              Who Should Join?
            </h3>

            <div className="grid grid-cols-2 gap-6 mt-4">

              {/* ITEM */}
              <div className="flex gap-3">
                <div className="bg-green-100 text-green-600 p-2 rounded-md">
                  <FiUser />
                </div>
                <div>
                  <h4 className="font-semibold">Beginners</h4>
                  <p className="text-sm text-gray-600">
                    No prior experience needed. We start from the basics.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-100 text-green-600 p-2 rounded-md">
                  <FiBriefcase />
                </div>
                <div>
                  <h4 className="font-semibold">Professionals</h4>
                  <p className="text-sm text-gray-600">
                    Fix posture and de-stress after long hours of work.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-100 text-green-600 p-2 rounded-md">
                  <FiHome />
                </div>
                <div>
                  <h4 className="font-semibold">Homemakers</h4>
                  <p className="text-sm text-gray-600">
                    Rejuvenate your energy and find time for yourself.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-100 text-green-600 p-2 rounded-md">
                  <FiActivity />
                </div>
                <div>
                  <h4 className="font-semibold">Seniors</h4>
                  <p className="text-sm text-gray-600">
                    Gentle movements tailored for mobility and joint health.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}