import React from 'react';

// Chronosphère 3D : trois anneaux qui tournent dans l'espace autour d'un noyau lumineux (CSS 3D, sans bibliothèque).
export default function Gyro({ className = '' }) {
  return (
    <div className={'gyro ' + className} aria-hidden="true">
      <div className="gyro-stage">
        <span className="gyro-ring r1"><i /></span>
        <span className="gyro-ring r2"><i /></span>
        <span className="gyro-ring r3"><i /></span>
        <span className="gyro-core" />
      </div>
    </div>
  );
}
