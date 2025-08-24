import React from 'react';
import Slider from '@/components/common/slider/Slider';

function ImagePreview({ src, show, onClose, alt }) {
    if (!show) return null; // Don't render anything if show is false

    return (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className='gallery-popup'>
                <div class="ngdialog-overlay"></div>
                <div className='ngdialog-content'>
                    <div className="bg-white p-3 rounded-lg max-w-4xl w-full relative" onClick={onClose}>
                        <div className='d-flex justify-content-between mb-2'>
                            <button
                                className="absolute top-2 right-2 text-white text-2xl font-bold bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center"
                                onClick={onClose}
                                aria-label="Close preview"
                            >
                                &times;
                            </button>
                            <img
                                src={src}
                                alt={alt || "Banner Preview"}
                                className="max-w-full max-h-[80vh] object-contain"
                                onError={() => console.error(`Failed to load preview image: ${src}`)}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ImagePreview;
