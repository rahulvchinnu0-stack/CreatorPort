'use client';

import { useState, useEffect } from 'react';
import { store } from '@/lib/store';
import { CreatorProfile, UserSession } from '@/types';

export function useCreatorStore(profileId?: string) {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [activeProfile, setActiveProfile] = useState<CreatorProfile | undefined>(undefined);
  const [isLoaded, setIsLoaded] = useState(false);

  const refreshData = () => {
    const user = store.getCurrentUser();
    setCurrentUser(user);
    if (profileId) {
      setActiveProfile(store.getProfileById(profileId));
    } else if (user?.profileId) {
      setActiveProfile(store.getProfileById(user.profileId));
    } else {
      setActiveProfile(undefined);
    }
    setIsLoaded(true);
  };

  useEffect(() => {
    refreshData();
    const handleUpdate = () => refreshData();
    window.addEventListener('creatorport_data_updated', handleUpdate);
    return () => window.removeEventListener('creatorport_data_updated', handleUpdate);
  }, [profileId]);

  return {
    currentUser,
    activeProfile,
    isLoaded,
    refreshData,
  };
}
