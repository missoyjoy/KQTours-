import React, { useRef, useEffect } from "react";
import Globe from "react-globe.gl";

export default function RealGlobe() {
  const globeEl = useRef();

  useEffect(() => {
    // Optional: auto-rotate
    globeEl.current.controls().autoRotate = true;
    globeEl.current.controls().autoRotateSpeed = 0.3;
  }, []);

  return (
    <div className="w-48 h-48 md:w-64 md:h-64">
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="transparent"
        width={400}
        height={400}
        showAtmosphere={true}
        atmosphereColor="#C5A46D"
        atmosphereAltitude={0.25}
      />
    </div>
  );
}
