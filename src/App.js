// File: src/App.jsx
import React from 'react';
import PopularRow from "./components/PopularRow";
import TrendingRow from "./components/TrendingRow";
import TopRow from "./components/TopRow";
import Header from './components/Header';
import Hero from './components/Hero';
import CarouselRow from "./components/CarouselRow";
import { popularPosters, trendingPosters, topPosters } from "./data/posters";
import Feature from './components/Feature';
import FAQSection from './components/FAQSection';
import CTASection from "./components/CTASection";
import Footer from './components/Footer';
import Loader from './components/Loader';
import { ROWS } from './data/rows';
import { FAQ } from './data/faq';
import './index.css';





export default function App(){
return (
<div>
<Header />
<Hero />
{/*<PopularRow />
<TrendingRow />
<TopRow />*/}
<CarouselRow title="Popular on Netflix" items={popularPosters} cardWidth={180} gap={12} />
<CarouselRow title="Trending Now" items={trendingPosters} cardWidth={180} gap={12} />
<CarouselRow title="Top 10 in your country" items={topPosters} cardWidth={180} gap={12} />
<Feature title="Enjoy on your TV" description="Watch on smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more." />
<Feature reverse title="Download your shows to watch offline" description="Save your favourites and always have something to watch." />
<FAQSection data={FAQ} />
<CTASection />
<Loader />
<Footer />
</div>
);
}