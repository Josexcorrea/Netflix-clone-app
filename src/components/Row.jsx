import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import MovieModal from './MovieModal';

const Row = ({title, fetchURL}) => {
    const [movies, setMovies] = useState([])
    const [selectedMovie, setSelectedMovie] = useState(null)
    const rowRef = React.useRef(null)

    useEffect(()=> {
        axios.get(fetchURL).then((response) => {
            setMovies(response.data.results)
        });
    },[fetchURL]);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { current } = rowRef;
            const scrollAmount = 500;
            if (direction === 'left') {
                current.scrollLeft -= scrollAmount;
            } else {
                current.scrollLeft += scrollAmount;
            }
        }
    };

  return (
    <>
        <h2 className= 'text-white font-bold md:text-xl p-4'>{title}</h2>
        <div className= 'relative flex items-center group'>
            <MdChevronLeft
                onClick={() => scroll('left')}
                className='absolute left-0 z-40 hidden group-hover:block cursor-pointer text-white text-4xl opacity-50 hover:opacity-100 transition-all duration-200'
                size={40}
            />
            <div
                id={'slider'}
                ref={rowRef}
                className='w-full h-full overflow-x-scroll whitespace-nowrap scroll-smooth scrollbar-hide'
            >
                {movies.map((item) => (
                    <div 
                        key={item.id} 
                        onClick={() => setSelectedMovie(item)}
                        className= 'w-[160px] sm:w-[200px] md:w-[240px] lg:w-[280px] inline-block cursor-pointer relative p-2 hover:scale-105 transition-transform duration-200'
                    >
                        <img className ='w-full h-auto block rounded' 
                        src={`https://image.tmdb.org/t/p/w500/${item?.backdrop_path}`} 
                        alt={item?.title} 
                        />
                        <div className= 'absolute top-0 left-0 w-full h-full hover:bg-black/80 opacity-0 hover:opacity-100 text-white rounded'>
                            <p className= 'white-space-normal text-xs md:text-sm font-bold flex justify-center items-center h-full text-center'>{item?.title}</p>
                        </div>
                    </div>
                ))}
            </div>
            <MdChevronRight
                onClick={() => scroll('right')}
                className='absolute right-0 z-40 hidden group-hover:block cursor-pointer text-white text-4xl opacity-50 hover:opacity-100 transition-all duration-200'
                size={40}
            />
        </div>
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </>
  );
};

export default Row;