import { useEffect, useState } from 'react';

const useTimer = (duration = 200) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  return { loading };
};

export default useTimer;
