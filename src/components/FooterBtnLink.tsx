import Link from 'next/link'
import React from 'react'

const FooterBtnLink = ({ name }: { name: string }) => {
  return (
    <Link
      href={"/pages/home"}
      className="font-[family-name:var(--font-open-sans)] text-sm md:text-base text-[var(--color-text-on-primary)] hover:underline underline-offset-2 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-[var(--color-primary)] rounded"
    >
      {name}
    </Link>
  );
};

export default FooterBtnLink