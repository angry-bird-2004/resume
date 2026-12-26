import React, { useState, useEffect } from 'react';

export default function TypingRole({ roles = [] }) {
  const safeRoles = roles.length > 0 ? roles : ['Frontend Web Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const activeIndex = roleIndex % safeRoles.length;
  const current = safeRoles[activeIndex];

  useEffect(() => {
    let timer;

    if (!isDeleting && charIndex < current.length) {
      timer = setTimeout(() => setCharIndex((prev) => prev + 1), 65);
    } else if (!isDeleting && charIndex === current.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex((prev) => prev - 1), 35);
    } else if (isDeleting && charIndex === 0) {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % safeRoles.length);
      }, 150);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, current, safeRoles.length]);

  return (
    <div className="inline-flex items-center px-3 py-1.5 bg-white border-2 border-[#2563EB] text-[#2563EB] font-mono text-xs sm:text-sm font-bold shadow-[3px_3px_0px_#2563EB] min-h-[34px]">
      <span className="mr-1.5 opacity-70">&gt;</span>
      <span>{current.substring(0, charIndex)}</span>
      <span className="inline-block w-2 h-4 bg-[#2563EB] ml-1 animate-pulse" aria-hidden="true" />
    </div>
  );
}
