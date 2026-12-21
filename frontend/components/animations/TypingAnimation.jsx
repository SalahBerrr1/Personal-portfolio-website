"use client";
import { useEffect, useState, useMemo } from "react";

export default function TypingAnimation({ text, jobs, speed = 100, delayBetween = 1000, loop = true }) {
  const jobList = useMemo(() => {
    if (jobs && Array.isArray(jobs)) return jobs;
    if (text) return [text];
    return ['Loading...'];
  }, [text, jobs]);

  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Single text vs multiple jobs mode
  const isSingleText = useMemo(() => !jobs || !Array.isArray(jobs) || jobs.length <= 1, [jobs]);

  useEffect(() => {
    const currentJob = jobList[currentIndex];
    
    let timeout;

    if (!isDeleting) {
      // Typing
      if (displayText.length < currentJob.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentJob.substring(0, displayText.length + 1));
        }, speed);
      } else {
        // Finished typing
        if (isSingleText && !loop) return; // For single text without loop
        
        timeout = setTimeout(() => {
          if (isSingleText && loop) {
            // Single text with loop: delete and retype
            setIsDeleting(true);
          } else if (!isSingleText) {
            // Multiple jobs: pause then delete
            timeout = setTimeout(() => {
              setIsDeleting(true);
            }, delayBetween);
          }
        }, delayBetween);
      }
    } else {
      // Deleting
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.substring(0, displayText.length - 1));
        }, speed / 2);
      } else {
        // Finished deleting
        setIsDeleting(false);
        const nextIndex = (currentIndex + 1) % jobList.length;
        setCurrentIndex(nextIndex);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, jobList, speed, delayBetween, loop, isSingleText]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="ml-0.5 animate-pulse">|</span>
    </span>
  );
}