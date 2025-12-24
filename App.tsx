
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { WrapData, DEFAULT_DATA } from './types';
import { StoryLayout } from './components/StoryLayout';
import Story1 from './components/stories/Story1';
import Story2 from './components/stories/Story2';
import StoryTime from './components/stories/StoryTime';
import Story4 from './components/stories/Story4';
import Story5 from './components/stories/Story5';
import Story7 from './components/stories/Story7';
import StoryRatingIntro from './components/stories/StoryRatingIntro';
import Story10 from './components/stories/Story10';
import StoryFinal from './components/stories/StoryFinal';

// Helper: Proper Case
const toProperCase = (str: string) => {
  if (!str) return "";
  return str.toLowerCase().replace(/\b\w/g, s => s.toUpperCase());
};

// Helper: Minutes to H/M
const formatMinutes = (minutesStr: string) => {
  const totalMinutes = parseInt(minutesStr, 10);
  if (isNaN(totalMinutes)) return minutesStr;
  if (totalMinutes < 60) return `${totalMinutes} mins`;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

/**
 * Helper: YYYYMMDD to "Month Date, YYYY"
 * Fallback to YYYY-MM-DD if formatting fails.
 * Never show raw YYYYMMDD.
 */
const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  
  // Clean string of any non-digit chars for format checking
  const cleanStr = dateStr.replace(/\D/g, '');
  
  if (cleanStr.length === 8) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const y = cleanStr.substring(0, 4);
    const mStr = cleanStr.substring(4, 6);
    const dStr = cleanStr.substring(6, 8);
    const mIndex = parseInt(mStr, 10) - 1;
    const d = parseInt(dStr, 10);
    
    // If it's a valid date structure, use the fancy format
    if (mIndex >= 0 && mIndex <= 11 && d > 0 && d <= 31) {
      return `${months[mIndex]} ${d}, ${y}`;
    }
    
    // Fallback for 8-digit strings that are dates but maybe invalid or for robustness
    return `${y}-${mStr}-${dStr}`;
  }
  
  // If it's already got hyphens or is some other format, leave it
  return dateStr;
};

const STORY_DURATIONS = [
  3000, // story_intro
  5000, // story_summary_stats
  3000, // story_remember_date
  5000, // story_longest_ride
  3000, // story_rating_intro
  5000, // story_captain_rating
  5000, // story_favourite_service
  4000, // story_time_spent
  0     // story_thank_you (0 means no auto-slide)
];

const processData = (raw: any): WrapData => {
  const rawTime = parseInt(raw.total_time_spent_riding || DEFAULT_DATA.totalTimeRaw.toString(), 10);
  
  // Prioritize 'story_remember_date' if passed, else fallback to 'longest_ride_date'
  const dateToFormat = raw.story_remember_date || raw.longest_ride_date || DEFAULT_DATA.longestRideDate;
  
  return {
    userName: raw.user_name || DEFAULT_DATA.userName,
    totalRides: raw.total_rides_completed || DEFAULT_DATA.totalRides,
    totalKm: raw.total_distance_travelled || DEFAULT_DATA.totalKm,
    totalTime: formatMinutes(raw.total_time_spent_riding || DEFAULT_DATA.totalTimeRaw.toString()),
    totalTimeRaw: rawTime,
    uniqueCaptains: raw.unique_captains_rode_with || DEFAULT_DATA.uniqueCaptains,
    avgRating: raw.avg_captain_rating_given || DEFAULT_DATA.avgRating,
    favouriteService: toProperCase(raw.favourite_service || DEFAULT_DATA.favouriteService),
    longestRideDate: formatDate(dateToFormat),
    longestRideDuration: formatMinutes(raw.longest_ride_time_taken || DEFAULT_DATA.longestRideDuration),
    longestRideService: toProperCase(raw.longest_ride_service || DEFAULT_DATA.longestRideService),
    longestRideKm: raw.longest_ride_distance || DEFAULT_DATA.longestRideKm,
    longestRidePickup: raw.longest_ride_pickup_cluster || DEFAULT_DATA.longestRidePickup,
    longestRideDrop: raw.longest_ride_drop_cluster || DEFAULT_DATA.longestRideDrop,
    uniqueCities: raw.unique_cities || DEFAULT_DATA.uniqueCities,
    favouriteCity: toProperCase(raw.favourite_city || DEFAULT_DATA.favouriteCity),
    favoritePickup: toProperCase(raw.favorite_pickup || DEFAULT_DATA.favoritePickup),
    favoriteDrop: toProperCase(raw.favorite_drop || DEFAULT_DATA.favoriteDrop),
    favoriteTime: raw.favorite_time || DEFAULT_DATA.favoriteTime,
    favoriteWeekendWeekday: raw.favorite_weekend_weekday || DEFAULT_DATA.favoriteWeekendWeekday,
  } as WrapData;
};

const App: React.FC = () => {
  const [data, setData] = useState<WrapData>(() => processData({}));
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const totalStories = STORY_DURATIONS.length;
  
  // Ref to track the last time a navigation happened to prevent "double-jumping"
  const lastNavTimeRef = useRef<number>(0);
  const NAV_COOLDOWN = 500; // ms

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRawData: any = {};
    params.forEach((value, key) => {
      urlRawData[key] = value;
    });
    
    const hasAnyParam = Object.keys(urlRawData).length > 0;
    if (hasAnyParam) setData(processData(urlRawData));
  }, []);

  const handleNext = useCallback(() => {
    const now = Date.now();
    if (now - lastNavTimeRef.current < NAV_COOLDOWN) return;
    
    lastNavTimeRef.current = now;
    setCurrentStoryIndex(prev => (prev < totalStories - 1 ? prev + 1 : prev));
  }, [totalStories]);

  const handlePrev = useCallback(() => {
    const now = Date.now();
    if (now - lastNavTimeRef.current < NAV_COOLDOWN) return;

    lastNavTimeRef.current = now;
    if (currentStoryIndex > 0) setCurrentStoryIndex(prev => prev - 1);
  }, [currentStoryIndex]);

  // Auto-slide effect with dynamic durations
  useEffect(() => {
    const duration = STORY_DURATIONS[currentStoryIndex];
    if (duration > 0 && currentStoryIndex < totalStories - 1) {
      const timer = setTimeout(() => {
        handleNext();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [currentStoryIndex, handleNext, totalStories]);

  // Clarity Tracking Effect
  useEffect(() => {
    const eventNames = [
      "story_intro",
      "story_summary_stats",
      "story_remember_date",
      "story_longest_ride",
      "story_rating_intro",
      "story_captain_rating",
      "story_favourite_service",
      "story_time_spent",
      "story_thank_you"
    ];
    
    const currentEvent = eventNames[currentStoryIndex];
    
    if (currentEvent && typeof window !== 'undefined') {
      const clarity = (window as any).clarity;
      if (typeof clarity === 'function') {
        clarity("event", currentEvent);
      }
    }
  }, [currentStoryIndex]);

  const renderStory = () => {
    switch (currentStoryIndex) {
      case 0: return <Story1 data={data} />;
      case 1: return <Story2 data={data} />;
      case 2: return <Story4 data={data} />;
      case 3: return <Story5 data={data} />;
      case 4: return <StoryRatingIntro data={data} />;
      case 5: return <Story10 data={data} />;
      case 6: return <Story7 data={data} />;
      case 7: return <StoryTime data={data} />;
      case 8: return <StoryFinal data={data} />;
      default: return <Story1 data={data} />;
    }
  };

  return (
    <div className="w-full h-screen bg-neutral-900 flex items-center justify-center font-sans overflow-hidden">
      <StoryLayout 
        currentIndex={currentStoryIndex} 
        totalStories={totalStories} 
        onNext={handleNext} 
        onPrev={handlePrev}
        currentDuration={STORY_DURATIONS[currentStoryIndex]}
      >
        {renderStory()}
      </StoryLayout>
    </div>
  );
};

export default App;
