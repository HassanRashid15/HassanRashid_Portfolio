import { useState } from 'react';

// Simple in-memory cache for project data
const CACHE_KEY = 'projects-cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Fallback project data since we don't have API yet
const FALLBACK_DATA = [
  {
    id: 1,
    title: "Portfolio Website",
    subtitle: "Personal Portfolio",
    description: "Modern portfolio built with Next.js and TypeScript",
    live: "https://example.com",
    github: "https://github.com/example",
    logo: "/Assets/Images/portfolioimg.webp",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    caseStudy: true
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    subtitle: "Online Shopping",
    description: "Full-stack e-commerce solution",
    live: "https://example.com",
    github: "https://github.com/example",
    logo: "/Assets/Images/portfolioimg.webp",
    tags: ["React", "Node.js", "MongoDB"],
    caseStudy: true
  },
  {
    id: 3,
    title: "Task Management App",
    subtitle: "Productivity Tool",
    description: "Collaborative task management system",
    live: "https://example.com",
    github: "https://github.com/example",
    logo: "/Assets/Images/portfolioimg.webp",
    tags: ["Vue.js", "Firebase", "Tailwind"],
    caseStudy: true
  },
  {
    id: 4,
    title: "Social Media Dashboard",
    subtitle: "Analytics Platform",
    description: "Real-time social media analytics",
    live: "https://example.com",
    github: "https://github.com/example",
    logo: "/Assets/Images/portfolioimg.webp",
    tags: ["React", "Chart.js", "API"],
    caseStudy: true
  }
];

type CachedProject = (typeof FALLBACK_DATA)[number];

export function useProjectCache() {
  const [cachedData, setCachedData] = useState<CachedProject[] | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchWithCache = async () => {
    setLoading(true);
    
    try {
      // Check cache first
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        const now = Date.now();
        
        // Return cached data if still valid
        if (now - timestamp < CACHE_DURATION) {
          setCachedData(data);
          setLoading(false);
          return data;
        }
      }

      // Use fallback data since we don't have API yet
      const freshData = FALLBACK_DATA;
      
      // Cache the data
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        data: freshData,
        timestamp: Date.now()
      }));
      
      setCachedData(freshData);
      setLoading(false);
      return freshData;
    } catch (error) {
      setLoading(false);
      return FALLBACK_DATA;
    }
  };

  const invalidateCache = () => {
    localStorage.removeItem(CACHE_KEY);
    setCachedData(null);
  };

  return {
    cachedData,
    loading,
    fetchWithCache,
    invalidateCache
  };
}
