import React from 'react'
import Main from '../components/Main.jsx'
import Row from '../components/Row.jsx'
import requests from '../Request.js'

const Home = () => {
  return (
    <>
    <div className='mb-60'>
       <Main/>
    </div>
       <Row title='Top Rated' fetchURL={requests.requestTopRated}/>
       <Row title='Popular' fetchURL={requests.requestPopular}/>
       <Row title='Now Playing' fetchURL={requests.requestNowPlaying}/>
       <Row title='Upcoming' fetchURL={requests.requestUpcoming}/>
       <Row title='Trending' fetchURL={requests.requestTrending} />
       <Row title='Action Movies' fetchURL={requests.requestActionMovies} />
       <Row title='Comedy Movies' fetchURL={requests.requestComedyMovies} />
       <Row title='Horror Movies' fetchURL={requests.requestHorrorMovies} />
       <Row title='Drama Movies' fetchURL={requests.requestDramaMovies} />
       <Row title='Romance Movies' fetchURL={requests.requestRomanceMovies} />
    </>
  );
};

export default Home;