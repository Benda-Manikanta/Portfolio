import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import EditorialLink from '../components/UI/EditorialLink';

const NotFound: React.FC = () => {
  return (
    <PageTransition>
      <section className="py-24 sm:py-32">
        <div className="editorial-container max-w-2xl space-y-6">
          <p className="eyebrow-label text-accent">404 · Page Not Found</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-ink">
            This page does not exist.
          </h1>
          <p className="text-base sm:text-[17px] leading-[1.7] text-slateInk">
            The link you followed may have moved or been updated as part of the portfolio redesign.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-5">
            <EditorialLink to="/" variant="primary">
              Return Home
            </EditorialLink>
            <EditorialLink to="/contact" variant="inline">
              Get in touch
            </EditorialLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default NotFound;
