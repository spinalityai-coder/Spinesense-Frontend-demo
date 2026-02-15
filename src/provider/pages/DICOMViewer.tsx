import React, { useState } from 'react';
import {
    Scroll,
    ZoomIn,
    Move,
    Maximize2,
    Ruler,
    Pencil,
    Settings,
    ChevronLeft,
    Info,
    LayoutGrid
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const DICOMViewer = () => {
    const { studyId } = useParams();
    const [activeTool, setActiveTool] = useState('scroll');
    const [selectedSeries, setSelectedSeries] = useState(0);

    const series = [
        { id: 0, name: "Sagittal T2", images: 24, active: true },
        { id: 1, name: "Axial T2", images: 32, active: false },
        { id: 2, name: "Sagittal T1", images: 24, active: false },
        { id: 3, name: "Axial T1", images: 32, active: false },
    ];

    const tools = [
        { id: 'scroll', icon: Scroll, label: 'Scroll' },
        { id: 'zoom', icon: ZoomIn, label: 'Zoom' },
        { id: 'pan', icon: Move, label: 'Pan' },
        { id: 'window', icon: Maximize2, label: 'Window/Level' },
        { id: 'measure', icon: Ruler, label: 'Measure' },
        { id: 'annotate', icon: Pencil, label: 'Annotate' },
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] bg-gray-950 text-gray-100 overflow-hidden">
            {/* Header */}
            <header className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
                <div className="flex items-center gap-4">
                    <Link to="/provider/dashboard" className="p-1 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors">
                        <ChevronLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-baseline gap-3">
                            <h1 className="text-lg font-semibold text-white tracking-wide">SANTOS, Maria</h1>
                            <span className="text-sm text-gray-400">F • 45Y • ID: 8847291</span>
                        </div>
                        <div className="text-xs text-gray-500 font-mono flex items-center gap-2">
                            <span>MRI LUMBAR SPINE</span>
                            <span>•</span>
                            <span>{new Date().toLocaleDateString()}</span>
                            <span>•</span>
                            <span>Northside Radiology Center</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-800 rounded text-gray-400 hover:text-white">
                        <LayoutGrid size={18} />
                    </button>
                    <button className="p-2 hover:bg-gray-800 rounded text-gray-400 hover:text-white">
                        <Settings size={18} />
                    </button>
                </div>
            </header>

            <div className="flex flex-1 min-h-0">
                {/* Left Toolbar */}
                <div className="w-14 flex flex-col items-center py-4 gap-4 bg-gray-900 border-r border-gray-800 z-10">
                    {tools.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => setActiveTool(tool.id)}
                            className={`p-3 rounded-lg transition-all ${activeTool === tool.id
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                            title={tool.label}
                        >
                            <tool.icon size={20} />
                        </button>
                    ))}
                </div>

                {/* Main Viewport */}
                <div className="flex-1 flex flex-col relative bg-black">
                    {/* Viewport Content */}
                    <div className="flex-1 relative bg-gray-900 m-1 border border-gray-800 rounded-sm overflow-hidden flex items-center justify-center">

                        {/* Crosshairs */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                            <div className="w-full h-px bg-cyan-400/50"></div>
                            <div className="h-full w-px bg-cyan-400/50 absolute"></div>
                        </div>

                        {/* Orientation Labels */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-500">A</div>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-500">P</div>
                        <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">R</div>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">L</div>

                        {/* Vertebral Labels Overlay */}
                        <div className="absolute right-24 top-1/2 -translate-y-1/2 flex flex-col gap-12 pointer-events-none">
                            {['T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1'].map((label, i) => (
                                <div key={label} className="text-right">
                                    <span className="text-white/80 font-semibold text-sm drop-shadow-md">{label}</span>
                                    <div className="h-px w-4 bg-yellow-400/60 inline-block ml-2 align-middle"></div>
                                </div>
                            ))}
                        </div>

                        {/* Placeholder Content */}
                        <div className="text-center">
                            <h2 className="text-2xl font-light text-gray-600 mb-2">DICOM Viewer</h2>
                            <p className="text-blue-400 font-mono text-sm">{series[selectedSeries].name}</p>
                            <p className="text-gray-700 text-xs mt-1">Image 14 / {series[selectedSeries].images}</p>
                        </div>

                        {/* Viewport Info Overlay (Corners) */}
                        <div className="absolute top-2 left-2 text-xs text-yellow-500 font-mono">
                            <div>Zoom: 1.25x</div>
                            <div>WL: 400 WW: 2000</div>
                        </div>
                        <div className="absolute bottom-2 right-2 text-xs text-white font-mono text-right">
                            <div>Thickness: 3.00mm</div>
                            <div>Location: -14.50</div>
                        </div>
                    </div>

                    {/* Series Thumbnails */}
                    <div className="h-32 bg-gray-900 border-t border-gray-800 p-2 flex gap-2 overflow-x-auto">
                        {series.map((item, index) => (
                            <button
                                key={item.id}
                                onClick={() => setSelectedSeries(index)}
                                className={`flex-shrink-0 w-28 h-full rounded border-2 transition-all relative overflow-hidden group ${selectedSeries === index
                                        ? 'border-blue-500 bg-gray-800'
                                        : 'border-transparent bg-gray-800 hover:border-gray-600'
                                    }`}
                            >
                                <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30">
                                    <ImagePlaceholder />
                                </div>
                                <div className="absolute bottom-0 inset-x-0 p-1 bg-gradient-to-t from-black/80 to-transparent">
                                    <div className={`text-xs font-medium truncate ${selectedSeries === index ? 'text-blue-400' : 'text-gray-300'}`}>
                                        {item.name}
                                    </div>
                                    <div className="text-[10px] text-gray-500">{item.images} imgs</div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Info Panel */}
                <div className="w-72 bg-gray-900 border-l border-gray-800 flex flex-col">
                    <div className="p-3 border-b border-gray-800">
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Study Information</h3>
                        <div className="space-y-2">
                            <InfoRow label="Modality" value="MR" />
                            <InfoRow label="Accession" value="ACC-2024-8991" />
                            <InfoRow label="Study Date" value="Oct 12, 2024" />
                            <InfoRow label="Ref. Phys" value="Dr. Michael Torres" />
                        </div>
                    </div>

                    <div className="p-3 border-b border-gray-800 flex-1">
                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Measurements & Annotations</h3>
                        <div className="space-y-3">
                            <MeasurementItem label="L4-L5 Disc Height" value="4.2 mm" type="distance" />
                            <MeasurementItem label="L4-L5 Canal Area" value="0.85 cm²" type="area" alert />
                            <MeasurementItem label="Spondylolisthesis" value="Grade I" type="text" />
                        </div>
                        <div className="mt-4 p-3 bg-blue-900/20 border border-blue-900/50 rounded text-xs text-blue-200 leading-relaxed">
                            <span className="font-semibold block mb-1">AI Finding:</span>
                            Possible annular fissure at L4-L5 disc level with associated high intensity zone (HIZ).
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between text-xs">
        <span className="text-gray-500">{label}</span>
        <span className="text-gray-300 font-medium">{value}</span>
    </div>
);

const MeasurementItem = ({ label, value, type, alert }: { label: string; value: string; type: string; alert?: boolean }) => (
    <div className={`p-2 rounded border ${alert ? 'bg-red-900/10 border-red-900/30' : 'bg-gray-800 border-gray-700'}`}>
        <div className="flex justify-between items-center mb-1">
            <span className={`text-xs font-medium ${alert ? 'text-red-400' : 'text-gray-300'}`}>{label}</span>
            {type === 'distance' && <Ruler size={12} className="text-gray-600" />}
            {type === 'area' && <Maximize2 size={12} className="text-gray-600" />}
        </div>
        <div className={`text-sm font-mono ${alert ? 'text-red-300' : 'text-white'}`}>{value}</div>
    </div>
);

const ImagePlaceholder = () => (
    <svg className="w-12 h-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export default DICOMViewer;
