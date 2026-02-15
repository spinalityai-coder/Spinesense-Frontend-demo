import { useParams } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ImagingViewer() {
    const { studyId } = useParams();

    return (
        <div className="h-full flex flex-col bg-black text-white rounded-lg overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-800">
                <div className="flex items-center gap-4">
                    <Link to="/provider/patients" className="text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-lg font-semibold">Lumbar Spine MRI</h1>
                        <p className="text-xs text-gray-400">Study ID: {studyId || 'Simulated-123'}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" title="Share">
                        <Share2 size={18} />
                    </button>
                    <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" title="Download">
                        <Download size={18} />
                    </button>
                    <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors" title="Fullscreen">
                        <Maximize2 size={18} />
                    </button>
                </div>
            </div>

            {/* Viewer Content */}
            <div className="flex-1 flex items-center justify-center relative bg-black">
                <div className="text-center">
                    <div className="w-16 h-16 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
                    <p className="text-gray-400">Loading DICOM Viewer...</p>
                    <p className="text-xs text-gray-600 mt-2">Integration Pending</p>
                </div>

                {/* Mock Grid Lines */}
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none opacity-20">
                    <div className="border border-gray-700"></div>
                    <div className="border border-gray-700"></div>
                    <div className="border border-gray-700"></div>
                    <div className="border border-gray-700"></div>
                </div>
            </div>

            {/* Footer controls */}
            <div className="bg-gray-900 p-2 text-center text-xs text-gray-500">
                Series 1/4 • Instance 12/84 • Zoom 100%
            </div>
        </div>
    );
}
