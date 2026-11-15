import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';

export const JourneyOverviewPage: React.FC = () => {
  const { data, getMediaById } = useCms();
  if (!data) return null;

  return (
    <div className="pt-28 pb-24 bg-[#F7F5ED] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
            Our Journey · Field Chronicle
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-medium text-[#173D32] text-balance">
            Seven Days of Learning and Experience
          </h1>
          <p className="text-base md:text-lg text-[#292D29]/80 leading-relaxed">
            Follow our day-by-day academic field journal with People&apos;s Peace Foundation in Jabalpur. Select any day to explore observations, photo galleries, video clips, and reflections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {data.journeyDays.map((day, idx) => {
            const media =
              getMediaById(day.featuredImageId) ||
              data.mediaAssets.find(
                (m) => m.mediaType === 'image' && m.journeyDay === day.dayNumber
              );
            return (
              <motion.article
                key={day.dayNumber}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-[#173D32]/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <MediaFrame
                    asset={media}
                    overrideAspectRatio="3:2"
                    overrideRadius="square"
                    hoverZoom
                    fallbackTitle={`Day 0${day.dayNumber} Frame`}
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#344B37]/80">
                      <span className="font-mono font-medium text-[#173D32] tabular-nums">
                        DAY {String(day.dayNumber).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{day.date}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-medium text-[#173D32]">
                      {day.title}
                    </h2>
                    <p className="text-sm text-[#292D29]/80 leading-relaxed">
                      {day.introduction}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <Link
                    to={`/journey/${day.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] hover:text-[#344B37] transition-colors"
                  >
                    Open Day Journal
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
