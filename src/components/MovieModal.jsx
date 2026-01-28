import React from 'react';
import { MdClose } from 'react-icons/md';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4'
      onClick={handleBackdropClick}
    >
      <div className='bg-black/95 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700 relative'>
        {/* Close Button */}
        <button
          onClick={onClose}
          className='sticky top-4 right-4 float-right text-white hover:text-red-600 transition-colors z-10 mb-2'
        >
          <MdClose size={40} />
        </button>

        {/* Movie Poster */}
        <div className='relative h-96 overflow-hidden'>
          <img
            className='w-full h-full object-cover'
            src={`https://image.tmdb.org/t/p/original/${movie?.backdrop_path}`}
            alt={movie?.title}
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black to-transparent'></div>
        </div>

        {/* Movie Details */}
        <div className='p-6 text-white'>
          <h1 className='text-4xl font-bold mb-4'>{movie?.title}</h1>

          {/* Rating and Date */}
          <div className='flex items-center gap-6 mb-6 flex-wrap'>
            <div className='flex items-center gap-2'>
              <span className='text-yellow-500 text-2xl'>★</span>
              <span className='text-xl font-semibold'>
                {movie?.vote_average?.toFixed(1)}/10
              </span>
            </div>
            <div className='text-lg text-gray-400'>
              Release Date: {movie?.release_date || 'N/A'}
            </div>
          </div>

          {/* Description */}
          <div className='mb-6'>
            <h2 className='text-xl font-bold mb-2'>Synopsis</h2>
            <p className='text-gray-300 leading-relaxed'>
              {movie?.overview || 'No description available'}
            </p>
          </div>

          {/* Additional Info */}
          <div className='grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-700'>
            <div>
              <p className='text-gray-400 text-sm mb-1'>Vote Count</p>
              <p className='text-lg font-semibold'>{movie?.vote_count?.toLocaleString()}</p>
            </div>
            <div>
              <p className='text-gray-400 text-sm mb-1'>Popularity</p>
              <p className='text-lg font-semibold'>{movie?.popularity?.toFixed(1)}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className='flex gap-4'>
            <button className='bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition-colors'>
              Watch Now
            </button>
            <button className='border border-gray-600 hover:border-white text-white font-bold py-3 px-8 rounded transition-colors'>
              Add to Watchlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
