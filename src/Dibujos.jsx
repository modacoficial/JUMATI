import React from 'react';

export const Leon = () => (
  <svg width="240" height="240" viewBox="0 0 200 200" role="img" aria-label="León">
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={100 + 66 * Math.cos(i * Math.PI / 6)} cy={100 + 66 * Math.sin(i * Math.PI / 6)} r="28" fill={i % 2 ? '#F28C28' : '#FF9F43'} />
    ))}
    <circle cx="100" cy="100" r="72" fill="#F28C28" />
    <circle cx="100" cy="105" r="62" fill="#FFD166" />
    <ellipse cx="100" cy="128" rx="34" ry="26" fill="#FFF3D1" />
    <circle cx="76" cy="92" r="11" fill="#1F2A55" /><circle cx="124" cy="92" r="11" fill="#1F2A55" />
    <circle cx="80" cy="88" r="4" fill="#fff" /><circle cx="128" cy="88" r="4" fill="#fff" />
    <path d="M88 112h24l-12 13z" fill="#1F2A55" />
    <path d="M78 133q11 14 22-6q11 20 22 6" fill="none" stroke="#1F2A55" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

export const Cara = ({ nina }) => (
  <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill={nina ? '#6B3F2A' : '#2E2320'} />
    <circle cx="50" cy="57" r="35" fill="#F6C7A0" />
    {nina && <path d="M62 12l20-8v22z" fill="#FF6BA8" />}
    <circle cx="37" cy="54" r="5" fill="#1F2A55" /><circle cx="63" cy="54" r="5" fill="#1F2A55" />
    <path d="M37 70q13 12 26 0" fill="none" stroke="#1F2A55" strokeWidth="4" strokeLinecap="round" />
  </svg>
);
