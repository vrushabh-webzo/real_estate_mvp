import { ArrowUpRight, Upload } from 'lucide-react';

export default function VirtualTourHeader({
  fileInputRef,
  onFileUpload,
  customModelName,
  hasCustomModel,
  onRestoreResidence,
  onOpenInquiry
}) {
  return (
    <div className="container-editorial pb-7">
      <div className="flex flex-wrap justify-between items-end gap-5">
        <div>
          <div className="eyebrow mb-2.5">Interactive 3D Spatial Studio · Three.js &amp; R3F</div>
          <h1 className="display-section text-[clamp(2rem,4vw,3.2rem)] text-balance">
            The Aurelia Sky Residence — 3D Tour
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            onChange={onFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-outline-light !px-4 !py-2.5 !text-[0.72rem]"
          >
            <Upload size={14} />
            <span>{customModelName ? `Loaded: ${customModelName}` : 'Load .GLB / .GLTF'}</span>
          </button>
          {hasCustomModel && (
            <button type="button" onClick={onRestoreResidence} className="btn-outline-light !px-3.5 !py-2.5 !text-[0.72rem]">
              Restore Residence
            </button>
          )}
          <button type="button" onClick={() => onOpenInquiry(null)} className="btn-champagne !px-5 !py-2.5 !text-[0.72rem]">
            <span>Guided Live Tour</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
