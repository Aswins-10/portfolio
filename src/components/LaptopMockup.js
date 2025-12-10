// src/components/LaptopMockup.js
import React from 'react';
import profile from '../assets/profile.jpg'; // or your hero image

export default function LaptopMockup() {
  return (
    <div className="laptop-mock-container" data-aos="fade-up">
      {/* whole laptop */}
      <div className="laptop-mock">
        {/* monitor / lid */}
        <div className="laptop-monitor">
          <div className="monitor-inner">
            <div className="monitor-avatar-wrap">
              <img src={profile} alt="Aswin" className="monitor-avatar" />
            </div>
          </div>
        </div>

        {/* keyboard base */}
        <div className="laptop-base">
          <div className="laptop-keyboard" />
        </div>
      </div>
    </div>
  );
}
