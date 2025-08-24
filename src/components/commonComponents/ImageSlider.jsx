import React from 'react';
import Slider from '@/components/common/slider/Slider';

function ImageSlider({ selectedAlbumImages, closeModal }) {
  return (

    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className='gallery-popup'>
        <div class="ngdialog-overlay"></div>
        <div className='ngdialog-content'>
          <div className="bg-white p-3 rounded-lg max-w-4xl w-full relative">
            <div className='d-flex justify-content-between mb-2'>
            <h4 className="text-2xl font-semibold mb-0">Album Images</h4>
            <button onClick={closeModal} className="font-bold text-gray-700 font-size-25 top-7">
              &times;
            </button>
            </div>
            {selectedAlbumImages.length > 0 ? (
              <Slider data={selectedAlbumImages} type={'GALLERY'} />
            ) : (
              <p className="text-center text-gray-500">No images in this album.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageSlider;