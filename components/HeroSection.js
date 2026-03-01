"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const carRef = useRef(null);
  const textRef = useRef(null);
  const stripRef = useRef(null);
  const statsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=4000",          
          scrub: 0.8,             
          pin: true,              
          anticipatePin: 1,
        },
      });

  
      tl.to(carRef.current, {
        x: window.innerWidth - 450,
        ease: "none",            
        duration: 1,
      }, 0);


      tl.to(stripRef.current, {
        backgroundColor: "#4ade80",
        ease: "none",
        duration: 1,
      }, 0);

 
      tl.to(textRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        duration: 1,
      }, 0);


      tl.from(statsRef.current, {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        ease: "power1.out",
        duration: 0.6,
      }, 0.25);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="h-screen flex flex-col items-center justify-center">

 
        <div
          ref={stripRef}
          className="w-full h-40 bg-black relative overflow-hidden flex items-center"
        >
      
          <h1
            ref={textRef}
            className="absolute left-10 text-7xl md:text-8xl font-extrabold tracking-tight text-white whitespace-nowrap"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            WELCOME ITZFIZZ
          </h1>

        
          <img
            ref={carRef}
            src="/car.png"
            alt="car"
            className="absolute left-0 w-[400px] will-change-transform"
          />
        </div>


        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-10 px-10">
          {[
            {
              value: "58%",
              text: "Increase in pick up point use",
              color: "bg-lime-400 text-black",
            },
            {
              value: "27%",
              text: "Increase in operational efficiency",
              color: "bg-gray-800 text-white",
            },
            {
              value: "23%",
              text: "Decrease in customer phone calls",
              color: "bg-sky-400 text-black",
            },
            {
              value: "40%",
              text: "Faster delivery turnaround",
              color: "bg-orange-500 text-black",
            },
          ].map((stat, index) => (
            <div
              key={index}
              ref={(el) => (statsRef.current[index] = el)}
              className={`w-72 p-8 rounded-xl shadow-xl ${stat.color}`}
            >
              <h2 className="text-4xl font-bold">{stat.value}</h2>
              <p className="mt-2 text-sm">{stat.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}