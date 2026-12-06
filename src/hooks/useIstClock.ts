import { useEffect, useState } from 'react';

const istFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function formatIstNow(): string {
  return `${istFormatter.format(new Date())} IST`;
}

export function useIstClock(): string {
  const [time, setTime] = useState<string>(() => formatIstNow());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(formatIstNow());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return time;
}
