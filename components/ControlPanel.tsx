import React from 'react';
import type { AspectRatio, LightingStyle, CameraPerspective } from '../types';
import { ASPECT_RATIOS, LIGHTING_STYLES, CAMERA_PERSPECTIVES } from '../constants';

interface ControlPanelProps {
  aspectRatio: AspectRatio;
  setAspectRatio: (value: AspectRatio) => void;
  lightingStyle: LightingStyle;
  setLightingStyle: (value: LightingStyle) => void;
  cameraPerspective: CameraPerspective;
  setCameraPerspective: (value: CameraPerspective) => void;
}

const SelectInput = <T extends string,>({ label, value, onChange, options, icon }: { label: string, value: T, onChange: (value: T) => void, options: T[], icon: JSX.Element }) => (
  <div className="relative w-full">
    <label className="block text-sm font-medium text-content-200 mb-2">{label}</label>
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        {icon}
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="block w-full pl-10 pr-4 py-2 bg-base-100 border border-base-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  </div>
);


const ControlPanel: React.FC<ControlPanelProps> = ({
  aspectRatio,
  setAspectRatio,
  lightingStyle,
  setLightingStyle,
  cameraPerspective,
  setCameraPerspective,
}) => {
  return (
    <div className="w-full bg-base-100 p-6 rounded-lg shadow-md space-y-6">
      <h3 className="text-lg font-semibold text-content-100 border-b border-base-300 pb-3">Paramètres de l'image</h3>
      <SelectInput
        label="Rapport d'aspect"
        value={aspectRatio}
        onChange={setAspectRatio}
        options={ASPECT_RATIOS}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" /></svg>}
      />
      <SelectInput
        label="Style d'éclairage"
        value={lightingStyle}
        onChange={setLightingStyle}
        options={LIGHTING_STYLES}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
      />
      <SelectInput
        label="Perspective de la caméra"
        value={cameraPerspective}
        onChange={setCameraPerspective}
        options={CAMERA_PERSPECTIVES}
        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
      />
    </div>
  );
};

export default ControlPanel;