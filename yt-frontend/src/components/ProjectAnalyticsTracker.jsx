import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { isPublicPath, trackPageVisit } from '../services/projectTracking';

export default function ProjectAnalyticsTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    // "/" is the static home page, which tracks itself (src/homeAnalytics.js).
    if (pathname === '/' || !isPublicPath(pathname)) return undefined;
    return trackPageVisit(pathname);
  }, [pathname]);
  return null;
}
