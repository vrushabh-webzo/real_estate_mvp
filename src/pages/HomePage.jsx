import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPERTIES } from '../data/properties';
import PageTransition from '../components/common/PageTransition';
import HomeHero from '../components/home/HomeHero';
import HomeSearchSection from '../components/home/HomeSearchSection';
import HomeTicker from '../components/home/sections/HomeTicker';
import HomeFeaturedResidences from '../components/home/sections/HomeFeaturedResidences';
import HomeSpatialExperience from '../components/home/sections/HomeSpatialExperience';
import HomePropertyCategories from '../components/home/sections/HomePropertyCategories';
import HomeAureliaStandard from '../components/home/sections/HomeAureliaStandard';
import HomeBrandStatistics from '../components/home/sections/HomeBrandStatistics';
import HomeSignatureProjects from '../components/home/sections/HomeSignatureProjects';
import HomeTestimonials from '../components/home/sections/HomeTestimonials';
import HomeContactCallToAction from '../components/home/sections/HomeContactCallToAction';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage({ onOpenInquiry }) {
  const navigate = useNavigate();
  const heroBgRef = useRef(null);
  const rootRef = useRef(null);

  const [searchLoc, setSearchLoc] = useState('');
  const [searchCat, setSearchCat] = useState('All');
  const [searchBeds, setSearchBeds] = useState('Any');
  const [searchPrice, setSearchPrice] = useState('All');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true
            }
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLoc.trim()) params.set('q', searchLoc.trim());
    if (searchCat !== 'All') params.set('category', searchCat);
    if (searchBeds !== 'Any') params.set('beds', searchBeds);
    if (searchPrice !== 'All') params.set('price', searchPrice);
    navigate(`/properties?${params.toString()}`);
  };

  const featured = PROPERTIES.filter((p) => p.featured);
  const secondaryFeatured = featured.slice(1, 3);

  return (
    <PageTransition>
      <div ref={rootRef}>
        <HomeHero heroBgRef={heroBgRef} navigate={navigate} />

        <HomeTicker />

        <HomeSearchSection
          onSubmit={handleSearchSubmit}
          location={searchLoc}
          setLocation={setSearchLoc}
          category={searchCat}
          setCategory={setSearchCat}
          bedrooms={searchBeds}
          setBedrooms={setSearchBeds}
          price={searchPrice}
          setPrice={setSearchPrice}
        />

        <HomeFeaturedResidences
          leadProperty={featured[0]}
          secondaryFeatured={secondaryFeatured}
          onOpenInquiry={onOpenInquiry}
        />

        <HomeSpatialExperience />

        <HomePropertyCategories />

        <HomeAureliaStandard />

        <HomeBrandStatistics />

        <HomeSignatureProjects />

        <HomeTestimonials />

        <HomeContactCallToAction onOpenInquiry={onOpenInquiry} />
      </div>
    </PageTransition>
  );
}
