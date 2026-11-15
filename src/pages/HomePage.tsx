import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  HeartHandshake,
  Megaphone,
  PawPrint,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { ImageLightbox } from '../components/ImageLightbox';
import { VideoModal } from '../components/VideoModal';
import type { MediaAsset, PageSection } from '../types/cms';

export const HomePage: React.FC = () => {
  const { data, getMediaById } = useCms();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<MediaAsset | null>(null);

  if (!data) return null;

  const photos = data.mediaAssets.filter((m) => m.mediaType === 'image');
  const excludedHomeVideoIds = new Set([
    'media-day-3-video-1',
    'media-day-3-video-2',
    'media-day-3-video-3',
    'media-day-3-video-4',
    'media-day-5-video-1',
    'media-day-5-video-2',
    'media-day-5-video-3',
    'media-day-5-video-4',
    'media-day-6-video-1',
    'media-day-6-video-2',
    'media-day-6-video-3',
    'media-day-6-video-4',
  ]);
  const videos = data.mediaAssets.filter(
    (m) => m.mediaType === 'video' && !excludedHomeVideoIds.has(m.id)
  );
  const realFieldPhotos = photos.filter(
    (m) => !m.isPlaceholder && m.id !== data.projectDoc.studentImageId
  );
  const journeyFieldGallery = realFieldPhotos.filter(
    (m) =>
      ![
        'media-day-1-visit',
        'media-day-2-vision',
        'media-day-3-profile',
        'media-day-3-community-1',
        'media-day-3-shop',
        'media-day-3-dog-care',
        'media-day-3-community-2',
        'media-founder-portrait',
        'media-ngo-story',
        'media-day-5-profile',
        'media-day-5-feeding-dogs',
        'media-day-5-feeding-cows',
        'media-day-5-shelter-cow',
        'media-day-5-night-dog',
        'media-day-5-cow-closeup',
        'media-day-6-profile',
        'media-day-6-dog-vaccination',
        'media-day-6-puppy-care',
      ].includes(m.id)
  );
  const featuredPhotos = photos.filter((m) => m.isFeatured).slice(0, 5);
  const galleryForLightbox =
    journeyFieldGallery.length > 0
      ? journeyFieldGallery
      : featuredPhotos.length > 0
      ? featuredPhotos
      : photos.slice(0, 5);

  const renderSection = (sec: PageSection) => {
    switch (sec.key) {
      case 'hero': {
        const heroMedia: MediaAsset = {
          id: 'hero-ngo-logo',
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
          aspectRatio: '4:5',
          objectPosition: 'custom',
          focalX: 50,
          focalY: 50,
          objectFit: 'cover',
          zoom: 1.25,
          cornerRadius: 'rounded',
          displayOrder: 0,
          isFeatured: false,
          isPublished: true,
          createdAt: '',
        };
        return (
          <section
            key={sec.id}
            className="relative min-h-[88vh] flex items-center bg-[#F7F5ED] pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden"
          >
            <div className="max-w-[1280px] mx-auto px-5 md:px-10 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 space-y-6"
                >
                  <p className="text-xs md:text-sm font-medium tracking-[0.16em] uppercase text-[#344B37]">
                    {sec.kicker}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] leading-[1.06] font-medium text-[#173D32] text-balance">
                    {sec.heading}
                  </h1>
                  <p className="font-serif italic text-xl md:text-2xl text-[#344B37] leading-snug">
                    {sec.subheading}
                  </p>
                  <p className="text-base md:text-lg text-[#292D29]/80 leading-relaxed max-w-xl">
                    {sec.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    {sec.primaryButtonText && (
                      <Link
                        to={sec.primaryButtonLink || '/journey'}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium hover:bg-[#344B37] transition-all duration-200 whitespace-nowrap"
                      >
                        {sec.primaryButtonText}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                    {sec.secondaryButtonText && (
                      <Link
                        to={sec.secondaryButtonLink || '/about'}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#173D32]/30 text-[#173D32] text-sm font-medium hover:bg-[#E9E3D5] transition-all duration-200 whitespace-nowrap"
                      >
                        {sec.secondaryButtonText}
                      </Link>
                    )}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <div className="relative">
                    <MediaFrame
                      asset={heroMedia}
                      overrideAspectRatio="4:5"
                      overrideRadius="rounded"
                      className="bg-white shadow-xl border border-[#173D32]/10 max-h-[600px]"
                    />
                    <div className="mt-3 flex items-center justify-between text-xs text-[#292D29]/65 px-1">
                      <span>{data.ngoProfile.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>Field Documentation Frame</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-12 md:mt-16 flex justify-center lg:justify-start">
                <a
                  href="#compassion-intro"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#344B37]/80 hover:text-[#173D32] transition-colors"
                >
                  <span>Scroll to Explore</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </section>
        );
      }

      case 'intro': {
        const introMedia: MediaAsset = {
          id: 'intro-foundation-team',
          filePath:
            '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.56.30_PM_a7b57a5e.jpeg',
          mediaType: 'image',
          title: "People's Peace Foundation Field Team",
          caption:
            "Founder Manjit Kaur Ji with student volunteers during NGO fieldwork at People's Peace Foundation.",
          altText:
            "People's Peace Foundation founder Manjit Kaur Ji and student project volunteers",
          description:
            "Group photograph of Manjit Kaur Ji and students during NGO fieldwork",
          category: 'Founder & Team',
          journeyDay: null,
          dateLabel: 'NGO Field Team',
          isPlaceholder: false,
          aspectRatio: '3:2',
          objectPosition: 'custom',
          focalX: 50,
          focalY: 35,
          objectFit: 'cover',
          zoom: 1,
          cornerRadius: 'rounded',
          displayOrder: 0,
          isFeatured: false,
          isPublished: true,
          createdAt: '',
        };
        const studentPhoto = getMediaById(data.projectDoc.studentImageId);
        return (
          <section
            id="compassion-intro"
            key={sec.id}
            className="bg-[#FFFFFF] py-20 md:py-28 border-y border-[#173D32]/8"
          >
            <div className="max-w-[1280px] mx-auto px-5 md:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 space-y-6">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                    {sec.kicker}
                  </p>
                  <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#173D32] text-balance leading-tight">
                    {sec.heading}
                  </h2>
                  <p className="text-lg md:text-xl text-[#344B37] font-medium">
                    {sec.subheading}
                  </p>
                  <p className="text-base text-[#292D29]/80 leading-relaxed drop-cap">
                    {data.ngoProfile.introduction}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10">
                      <p className="text-xs uppercase tracking-wider text-[#344B37]/75">
                        Established
                      </p>
                      <p className="mt-1 font-serif text-xl font-medium text-[#173D32] tabular-nums">
                        {data.ngoProfile.establishedYear}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#292D29]/60">
                        {data.ngoProfile.establishedNote}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10">
                      <p className="text-xs uppercase tracking-wider text-[#344B37]/75">
                        Location
                      </p>
                      <p className="mt-1 font-serif text-lg font-medium text-[#173D32]">
                        {data.ngoProfile.location}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10">
                      <p className="text-xs uppercase tracking-wider text-[#344B37]/75">
                        Focus
                      </p>
                      <p className="mt-1 font-serif text-base font-medium text-[#173D32] leading-snug">
                        {data.ngoProfile.focusSummary}
                      </p>
                    </div>
                  </div>

                  {sec.primaryButtonText && (
                    <div className="pt-2">
                      <Link
                        to={sec.primaryButtonLink || '/about'}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] border-b border-[#173D32] pb-0.5 hover:text-[#344B37] transition-colors"
                      >
                        {sec.primaryButtonText}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6">
                  <MediaFrame
                    asset={introMedia}
                    overrideAspectRatio="3:2"
                    className="shadow-md border border-[#173D32]/10"
                  />
                </div>
              </motion.div>

              {/* Student Project Submission Information */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="mt-16 pt-14 border-t border-[#173D32]/10"
              >
                <div className="bg-[#F7F5ED] rounded-2xl border border-[#173D32]/10 p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-4 lg:col-span-3">
                    <MediaFrame
                      asset={studentPhoto}
                      overrideAspectRatio="4:5"
                      overrideRadius="rounded"
                      fallbackTitle="Student Photograph"
                      fallbackHint="Upload student portrait in Admin → Photo Gallery & assign in Website Content"
                      className="border border-[#173D32]/12 shadow-sm max-w-[260px] mx-auto md:mx-0"
                    />
                  </div>

                  <div className="md:col-span-8 lg:col-span-9 space-y-5">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                        Project Submitted By
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#173D32]">
                        {data.projectDoc.studentNames}
                      </h3>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2 border-t border-[#173D32]/10">
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                          College / Institute
                        </dt>
                        <dd className="mt-1 text-sm md:text-base font-medium text-[#173D32]">
                          {data.projectDoc.collegeName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                          Course
                        </dt>
                        <dd className="mt-1 text-sm md:text-base font-medium text-[#173D32]">
                          {data.projectDoc.courseName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                          Academic Submission
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#292D29]/80">
                          {data.projectDoc.submissionDate}
                        </dd>
                      </div>
                    </dl>

                    <div>
                      <Link
                        to="/project"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] border-b border-[#173D32] pb-0.5 hover:text-[#344B37] transition-colors"
                      >
                        Read Academic Project Report
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        );
      }

      case 'journey': {
        return (
          <section key={sec.id} className="bg-[#F7F5ED] py-20 md:py-28">
            <div className="max-w-[1280px] mx-auto px-5 md:px-10">
              <div className="max-w-2xl mb-14 space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                  {sec.kicker}
                </p>
                <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#173D32] text-balance">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#292D29]/80 leading-relaxed">
                  {sec.description}
                </p>
              </div>

              <div className="space-y-8">
                {data.journeyDays.map((day, idx) => {
                  const dayMedia =
                    getMediaById(day.featuredImageId) ||
                    photos.find((p) => p.journeyDay === day.dayNumber);
                  const imageFirst = idx % 2 === 1;
                  return (
                    <motion.article
                      key={day.dayNumber}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.6, delay: Math.min(idx * 0.05, 0.25) }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFFFFF] rounded-2xl p-6 md:p-8 border border-[#173D32]/10"
                    >
                      <div
                        className={`lg:col-span-5 ${
                          imageFirst ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <MediaFrame
                          asset={dayMedia}
                          overrideAspectRatio="3:2"
                          hoverZoom
                          fallbackTitle={`Day 0${day.dayNumber} Photograph Pending`}
                          fallbackHint="Assign a day photograph in Admin → Seven-Day Journey"
                        />
                      </div>

                      <div
                        className={`lg:col-span-7 space-y-4 ${
                          imageFirst ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#344B37]/80">
                          <span className="font-mono font-medium text-[#173D32] tabular-nums">
                            DAY {String(day.dayNumber).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{day.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{day.location}</span>
                        </div>

                        <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#173D32]">
                          Day {String(day.dayNumber).padStart(2, '0')} — {day.title}
                        </h3>

                        <p className="text-sm md:text-base text-[#292D29]/80 leading-relaxed">
                          {day.introduction}
                        </p>

                        <div className="pt-2">
                          <Link
                            to={`/journey/${day.slug}`}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E9E3D5] text-[#173D32] text-sm font-medium hover:bg-[#173D32] hover:text-[#F7F5ED] transition-colors"
                          >
                            View Details
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {journeyFieldGallery.length > 0 && (
                <div className="mt-16 pt-14 border-t border-[#173D32]/12 space-y-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                        Field &amp; Shelter Visual Record
                      </p>
                      <h3 className="font-serif text-2xl md:text-4xl font-medium text-[#173D32]">
                        Photographs from Shelter Care &amp; Field Visits
                      </h3>
                    </div>
                    <Link
                      to="/gallery"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] border-b border-[#173D32] pb-0.5 self-start md:self-auto hover:text-[#344B37] transition-colors"
                    >
                      Open Full Gallery
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                    {journeyFieldGallery.map((item, idx) => (
                      <figure
                        key={item.id}
                        className="bg-white rounded-xl overflow-hidden border border-[#173D32]/10 flex flex-col"
                      >
                        <MediaFrame
                          asset={item}
                          overrideAspectRatio="4:5"
                          overrideRadius="square"
                          hoverZoom
                          onClick={() => setLightboxIndex(idx)}
                        />
                        <figcaption className="p-3.5 space-y-1 flex-1">
                          <p className="text-[11px] font-mono uppercase tracking-wider text-[#B99A62]">
                            {item.journeyDay
                              ? `Day ${String(item.journeyDay).padStart(2, '0')}`
                              : item.category}
                          </p>
                          <p className="text-xs font-medium text-[#173D32] leading-snug">
                            {item.title}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      }

      case 'featured': {
        const layout = sec.layout || 'featured';
        return (
          <section key={sec.id} className="bg-[#E9E3D5] py-20 md:py-28">
            <div className="max-w-[1280px] mx-auto px-5 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-xl space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#344B37]">
                    {sec.kicker}
                  </p>
                  <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#173D32]">
                    {sec.heading}
                  </h2>
                  <p className="text-sm md:text-base text-[#292D29]/80">
                    {sec.description}
                  </p>
                </div>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] border-b border-[#173D32] pb-0.5 self-start md:self-auto"
                >
                  {sec.primaryButtonText || 'Open Full Gallery'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {layout === 'uniform' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {galleryForLightbox.map((item, idx) => (
                    <figure key={item.id} className="space-y-2.5">
                      <MediaFrame
                        asset={item}
                        overrideAspectRatio="4:5"
                        hoverZoom
                        onClick={() => setLightboxIndex(idx)}
                      />
                      <figcaption className="text-xs text-[#292D29]/75 px-1">
                        <span className="font-medium text-[#173D32]">{item.title}</span>
                        {item.journeyDay ? ` · Day 0${item.journeyDay}` : ''}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : layout === 'masonry' ? (
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                  {galleryForLightbox.map((item, idx) => (
                    <figure key={item.id} className="break-inside-avoid space-y-2">
                      <MediaFrame
                        asset={item}
                        hoverZoom
                        onClick={() => setLightboxIndex(idx)}
                      />
                      <figcaption className="text-xs text-[#292D29]/75 px-1">
                        {item.title}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {galleryForLightbox[0] && (
                    <figure className="md:col-span-7 space-y-2.5">
                      <MediaFrame
                        asset={galleryForLightbox[0]}
                        overrideAspectRatio="3:2"
                        hoverZoom
                        onClick={() => setLightboxIndex(0)}
                        className="h-full min-h-[300px]"
                      />
                      <figcaption className="text-xs text-[#292D29]/75">
                        {galleryForLightbox[0].title}
                      </figcaption>
                    </figure>
                  )}
                  <div className="md:col-span-5 grid grid-cols-2 gap-4">
                    {galleryForLightbox.slice(1, 5).map((item, idx) => (
                      <figure key={item.id} className="space-y-1.5">
                        <MediaFrame
                          asset={item}
                          overrideAspectRatio={idx < 2 ? '4:5' : '1:1'}
                          hoverZoom
                          onClick={() => setLightboxIndex(idx + 1)}
                        />
                        <figcaption className="text-[11px] text-[#292D29]/75 truncate">
                          {item.title}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      }

      case 'mission': {
        const pillars = [
          {
            title: 'Animal Care',
            desc: 'Everyday attentiveness to hydration, nutrition, clean resting areas, and calm handling.',
            Icon: PawPrint,
          },
          {
            title: 'Rescue and Assistance',
            desc: 'Coordinating timely local help and veterinary evaluation for distressed animals.',
            Icon: ShieldCheck,
          },
          {
            title: 'Community Awareness',
            desc: 'Encouraging neighborhood empathy, humane dialogue, and shared stewardship.',
            Icon: Megaphone,
          },
          {
            title: 'Social Responsibility',
            desc: 'Connecting academic management learning with real civic service and accountability.',
            Icon: HeartHandshake,
          },
        ];

        return (
          <section key={sec.id} className="bg-[#173D32] text-[#F7F5ED] py-20 md:py-28">
            <div className="max-w-[1280px] mx-auto px-5 md:px-10">
              <div className="max-w-2xl space-y-4 mb-14">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                  {sec.kicker}
                </p>
                <h2 className="font-serif text-3xl md:text-5xl font-medium text-white text-balance">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#F7F5ED]/80 leading-relaxed">
                  {sec.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {pillars.map(({ title, desc, Icon }) => (
                  <div
                    key={title}
                    className="p-6 rounded-2xl bg-[#344B37]/45 border border-white/10 space-y-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#B99A62]/20 text-[#B99A62] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-white">
                      {title}
                    </h3>
                    <p className="text-sm text-[#F7F5ED]/75 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              {data.ngoProfile.verifiedStats.length > 0 && (
                <div className="mt-12 pt-10 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6">
                  {data.ngoProfile.verifiedStats.map((st) => (
                    <div key={st.id}>
                      <p className="font-serif text-3xl md:text-4xl text-[#B99A62] tabular-nums">
                        {st.value}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-[#F7F5ED]/75">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      }

      case 'video': {
        const primaryVideo = videos[0];
        const coverAsset =
          getMediaById(sec.imageId) ||
          (primaryVideo?.thumbnailPath
            ? { ...primaryVideo, filePath: primaryVideo.thumbnailPath, mediaType: 'image' as const }
            : photos[3] || photos[0]);

        return (
          <section key={sec.id} className="bg-[#FFFFFF] py-20 md:py-28">
            <div className="max-w-[1280px] mx-auto px-5 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                    {sec.kicker}
                  </p>
                  <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#173D32] text-balance">
                    {sec.heading}
                  </h2>
                  <p className="text-base text-[#292D29]/80 leading-relaxed">
                    {sec.description}
                  </p>
                  {primaryVideo && (
                    <div className="pt-2 space-y-2 text-sm text-[#344B37]">
                      <p className="font-medium text-[#173D32]">
                        Featured Reel: {primaryVideo.title}
                      </p>
                      <p className="text-xs text-[#292D29]/65">
                        {primaryVideo.category}
                        {primaryVideo.journeyDay
                          ? ` · Day 0${primaryVideo.journeyDay}`
                          : ''}
                        {primaryVideo.duration ? ` · ${primaryVideo.duration}` : ''}
                      </p>
                    </div>
                  )}
                  <div className="pt-2 flex flex-wrap gap-4">
                    {primaryVideo && (
                      <button
                        type="button"
                        onClick={() => setActiveVideo(primaryVideo)}
                        className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium hover:bg-[#344B37] transition-colors"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        Watch Documentary
                      </button>
                    )}
                    <Link
                      to="/gallery?tab=videos"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#173D32]/25 text-[#173D32] text-sm font-medium hover:bg-[#E9E3D5] transition-colors"
                    >
                      All Videos
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div
                    onClick={() => primaryVideo && setActiveVideo(primaryVideo)}
                    role={primaryVideo ? 'button' : undefined}
                    tabIndex={primaryVideo ? 0 : undefined}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && primaryVideo) {
                        e.preventDefault();
                        setActiveVideo(primaryVideo);
                      }
                    }}
                    className="group relative rounded-2xl overflow-hidden shadow-lg border border-[#173D32]/10 cursor-pointer"
                  >
                    <MediaFrame
                      asset={coverAsset}
                      overrideAspectRatio="16:9"
                      hoverZoom
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex items-center justify-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#F7F5ED]/95 text-[#173D32] flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-200">
                        <Play className="w-6 h-6 md:w-7 md:h-7 ml-1 fill-current" />
                      </div>
                    </div>
                    {primaryVideo && (
                      <div className="absolute bottom-5 left-5 right-5 text-[#F7F5ED]">
                        <p className="text-xs uppercase tracking-wider text-[#B99A62]">
                          {primaryVideo.category}
                        </p>
                        <p className="font-serif text-lg md:text-xl mt-0.5">
                          {primaryVideo.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      }

      case 'closing': {
        const bgAsset = getMediaById(sec.imageId) || photos[2] || photos[0];
        return (
          <section
            key={sec.id}
            className="relative py-28 md:py-36 bg-[#173D32] text-[#F7F5ED] overflow-hidden"
          >
            {bgAsset?.filePath && (
              <img
                src={bgAsset.filePath}
                alt={bgAsset.altText || 'Documentary closing scene'}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-[#173D32]/85 via-[#173D32]/75 to-[#173D32]/90" />

            <div className="relative max-w-4xl mx-auto px-5 md:px-10 text-center space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B99A62]">
                {sec.kicker}
              </p>
              <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl font-medium text-white leading-tight text-balance">
                “{sec.heading}”
              </h2>
              <p className="text-base md:text-lg text-[#F7F5ED]/80 max-w-2xl mx-auto leading-relaxed">
                {sec.description}
              </p>
              {sec.primaryButtonText && (
                <div className="pt-4">
                  <Link
                    to={sec.primaryButtonLink || '/project'}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#B99A62] text-[#173D32] text-sm font-semibold hover:bg-[#c9ab74] transition-colors"
                  >
                    {sec.primaryButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </section>
        );
      }

      default:
        return null;
    }
  };

  const homeBlocks = data.customBlocks.filter((b) => b.page === 'home');

  return (
    <div>
      {data.pageSections.map((sec) => renderSection(sec))}

      {homeBlocks.length > 0 && (
        <section className="bg-[#F7F5ED] py-16 border-t border-[#173D32]/10">
          <div className="max-w-[1280px] mx-auto px-5 md:px-10 space-y-8">
            {homeBlocks.map((block) => (
              <div
                key={block.id}
                className="bg-white rounded-2xl p-8 border border-[#173D32]/10 space-y-3"
              >
                {block.kicker && (
                  <p className="text-xs uppercase tracking-[0.16em] text-[#B99A62]">
                    {block.kicker}
                  </p>
                )}
                <h3 className="font-serif text-2xl md:text-3xl text-[#173D32]">
                  {block.heading}
                </h3>
                <p className="text-base text-[#292D29]/80 leading-relaxed whitespace-pre-line">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <ImageLightbox
        items={galleryForLightbox}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
};
