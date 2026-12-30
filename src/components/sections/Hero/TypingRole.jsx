import React, { useState, useEffect } from 'react';

export default function TypingRole({ roles = [] }) {
  const safeRoles = roles.length > 0 ? roles : ['Full-Stack React Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const activeIndex = roleIndex % safeRoles.length;
  const current = safeRoles[activeIndex];

  useEffect(() => {
    let timer;

    if (!isDeleting && charIndex < current.length) {
      timer = setTimeout(() => setCharIndex((prev) => prev + 1), 60);
    } else if (!isDeleting && charIndex === current.length) {
      timer = setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex((prev) => prev - 1), 32);
    } else if (isDeleting && charIndex === 0) {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % safeRoles.length);
      }, 160);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, current, safeRoles.length]);

  return (
    <div
      className="text-sm min-[380px]:text-base sm:text-xl font-semibold flex items-center justify-center lg:justify-start min-h-[28px] min-w-0 break-words"
      style={{ color: 'var(--text-secondary)' }}
    >
      <span className="break-words">{current.substring(0, charIndex)}</span>
      <span
        className="inline-block w-0.5 h-4 sm:h-6 ml-1 rounded-full bg-violet-400 animate-pulse shrink-0"
        aria-hidden="true"
      />
    </div>
  );
}