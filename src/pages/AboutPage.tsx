import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import type { MediaAsset } from '../types/cms';

export const AboutPage: React.FC = () => {
  const { data, getMediaById } = useCms();
  if (!data) return null;

  const { ngoProfile, founderProfile, customBlocks } = data;
  const heroPhoto: MediaAsset = {
    id: 'about-ngo-logo',
    filePath:
      '/assets/aistudio/WhatsApp_Image_2026-11-14_at_11.16.16_PM_86f7a3d5.jpeg',
    mediaType: 'image',
    title: "People's Peace Foundation Logo",
    caption: "Official emblem of People's Peace Foundation — Seva Parmo Dharma.",
    altText: "People's Peace Foundation logo — Seva Parmo Dharma",
    description: "People's Peace Foundation official logo",
    category: 'Founder & Team',
    journeyDay: null,
    dateLabel: 'NGO Logo',
    isPlaceholder: false,
    aspectRatio: '3:2',
    objectPosition: 'custom',
    focalX: 50,
    focalY: 50,
    objectFit: 'cover',
    zoom: 1.2,
    cornerRadius: 'rounded',
    displayOrder: 0,
    isFeatured: false,
    isPublished: true,
    createdAt: '',
  };
  const storyPhoto = getMediaById(ngoProfile.storyImageId);
  const founderPhoto = getMediaById(founderProfile.imageId);
  const aboutBlocks = customBlocks.filter((b) => b.page === 'about');

  return (
    <div className="pt-24 md:pt-28 bg-[#F7F5ED]">
      {/* Section A: Introduction */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-5"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                About the Foundation
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-medium text-[#173D32] text-balance leading-tight">
                About {ngoProfile.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#344B37]">
                <span>
                  Est. {ngoProfile.establishedYear} ({ngoProfile.establishedNote})
                </span>
                <span aria-hidden="true">·</span>
                <span>{ngoProfile.location}</span>
              </div>

              <p className="text-base md:text-lg text-[#292D29]/85 leading-relaxed drop-cap">
                {ngoProfile.introduction}
              </p>

              <p className="text-sm text-[#344B37] font-medium">
                Primary Focus: {ngoProfile.focusSummary}
              </p>
            </motion.div>

            <div className="lg:col-span-6">
              <MediaFrame
                asset={heroPhoto}
                overrideAspectRatio="3:2"
                className="bg-white shadow-lg border border-[#173D32]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Where Compassion Began */}
      <section className="bg-[#FFFFFF] py-20 md:py-24 border-y border-[#173D32]/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <MediaFrame
                asset={storyPhoto}
                overrideAspectRatio="4:5"
                className="shadow-md border border-[#173D32]/10"
                showPlaceholderNote
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                Foundation Story
              </p>
              <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#173D32]">
                {ngoProfile.storyHeading}
              </h2>
              <div className="space-y-4 text-base md:text-lg text-[#292D29]/85 leading-relaxed whitespace-pre-line">
                {ngoProfile.storyContent}
              </div>
              {ngoProfile.storyNote && (
                <p className="text-xs italic text-[#344B37]/80 pt-3 border-t border-[#173D32]/10">
                  {ngoProfile.storyNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Founder Profile */}
      <section className="bg-[#E9E3D5] py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <MediaFrame
                asset={founderPhoto}
                overrideAspectRatio="4:5"
                fallbackTitle={founderProfile.name}
                fallbackHint="Upload verified founder portrait via Admin → Founder Profile"
                className="shadow-md border border-[#173D32]/10"
              />
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#344B37]">
                  Founder Profile · {founderProfile.role}
                </p>
                <h2 className="mt-2 font-serif text-3xl md:text-4xl font-medium text-[#173D32]">
                  {founderProfile.name}
                </h2>
                {founderProfile.nameNote && (
                  <p className="mt-1 text-xs text-[#292D29]/65 italic">
                    {founderProfile.nameNote}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="bg-[#F7F5ED] p-6 rounded-2xl border border-[#173D32]/10 space-y-2">
                  <h3 className="font-serif text-xl text-[#173D32]">Biography</h3>
                  <p className="text-sm text-[#292D29]/80 leading-relaxed whitespace-pre-line">
                    {founderProfile.biography}
                  </p>
                </div>
                <div className="bg-[#F7F5ED] p-6 rounded-2xl border border-[#173D32]/10 space-y-2">
                  <h3 className="font-serif text-xl text-[#173D32]">
                    Journey &amp; Motivation
                  </h3>
                  <p className="text-sm text-[#292D29]/80 leading-relaxed whitespace-pre-line">
                    {founderProfile.motivation}
                  </p>
                </div>
              </div>

              <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#173D32]/10 space-y-2">
                <h3 className="font-serif text-xl text-[#173D32]">
                  Key Contributions
                </h3>
                <p className="text-sm text-[#292D29]/80 leading-relaxed whitespace-pre-line">
                  {founderProfile.contributions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Areas of Work */}
      <section className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
              Areas of Work
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#173D32]">
              Documented Activities &amp; Care
            </h2>
            <p className="text-sm md:text-base text-[#292D29]/75">
              Confirmed focus areas observed during our field engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ngoProfile.areasOfWork
              .filter((a) => a.confirmed)
              .map((area, idx) => (
                <div
                  key={area.id}
                  className="p-7 rounded-2xl bg-[#F7F5ED] border border-[#173D32]/10 space-y-3"
                >
                  <span className="font-mono text-xs text-[#B99A62] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#173D32]">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[#292D29]/80 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Section E: Observed Working Process */}
      <section className="bg-[#173D32] text-[#F7F5ED] py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <div className="text-center space-y-3 mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
              Observed Field Workflow
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium text-white">
              Working Process
            </h2>
            <p className="text-xs text-[#F7F5ED]/75 italic max-w-xl mx-auto">
              {ngoProfile.workingProcessDisclaimer}
            </p>
          </div>

          <div className="space-y-4">
            {ngoProfile.workingProcess.map((step, i) => (
              <React.Fragment key={step.id}>
                <div className="p-6 rounded-2xl bg-[#344B37]/45 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#B99A62] text-[#173D32] font-mono text-sm font-semibold flex items-center justify-center shrink-0 tabular-nums">
                    {String(step.step).padStart(2, '0')}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-white font-medium">
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className="mt-1 text-sm text-[#F7F5ED]/75">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
                {i < ngoProfile.workingProcess.length - 1 && (
                  <div className="flex justify-center text-[#B99A62]">
                    <ArrowDown className="w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Section F: Leadership Thought */}
      <section className="bg-[#F7F5ED] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-5 md:px-10 flex items-center justify-center text-center">
          <p className="font-serif text-2xl md:text-3xl font-bold text-[#173D32] leading-relaxed">
            True leadership is not about changing the world overnight; it is about making a difference in every life that needs your kindness
          </p>
        </div>

        {aboutBlocks.length > 0 && (
          <div className="max-w-[1280px] mx-auto px-5 md:px-10 mt-12 space-y-6">
            {aboutBlocks.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-2xl p-8 border border-[#173D32]/10 space-y-2"
              >
                <h3 className="font-serif text-2xl text-[#173D32]">{b.heading}</h3>
                <p className="text-sm text-[#292D29]/80 leading-relaxed whitespace-pre-line">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
