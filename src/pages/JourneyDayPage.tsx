import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { ImageLightbox } from '../components/ImageLightbox';
import { VideoModal } from '../components/VideoModal';
import type { MediaAsset } from '../types/cms';

export const JourneyDayPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data, getMediaById } = useCms();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<MediaAsset | null>(null);

  if (!data) return null;

  const day = data.journeyDays.find((d) => d.slug === slug);
  if (!day) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 text-center space-y-5">
        <h1 className="font-serif text-4xl text-[#173D32]">
          Field Journal Entry Not Found
        </h1>
        <p className="text-base text-[#292D29]/75">
          This day entry may currently be saved as a draft or does not exist.
        </p>
        <Link
          to="/journey"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium"
        >
          Back to All Days
        </Link>
      </div>
    );
  }

  const featuredMedia = getMediaById(day.featuredImageId);
  const baseDayPhotos = data.mediaAssets.filter((m) => {
    if (m.mediaType !== 'image' || m.journeyDay !== day.dayNumber) return false;
    if (
      day.dayNumber === 3 &&
      (m.id === 'media-day-3-field' || m.id === 'media-day-3-shelter')
    ) {
      return false;
    }
    if (
      day.dayNumber === 5 &&
      (m.id === 'media-day-5-care' || m.id === 'media-day-5-rest')
    ) {
      return false;
    }
    if (
      day.dayNumber === 6 &&
      (m.id === 'media-day-6-shelter' || m.id === 'media-day-6-corner')
    ) {
      return false;
    }
    return true;
  });
  const dayVideos = data.mediaAssets.filter(
    (m) =>
      m.mediaType === 'video' &&
      m.journeyDay === day.dayNumber &&
      !m.isPlaceholder
  );
  const day1ExtraGallerySpecs = [
    {
      filePath: '/assets/aistudio/image_b162d570.png',
      title: 'Veterinary Clinic Visit',
    },
    {
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.23_PM_9ae549ab.jpeg',
      title: 'Calm Recovery & Care',
    },
    {
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.22_PM_2e3f01de.jpeg',
      title: 'Peaceful Shelter Moment',
    },
    {
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.21_PM_24e0afe4.jpeg',
      title: 'Individual Care Corner',
    },
    {
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.24_PM_ee09489e.jpeg',
      title: 'Student Team Field Visit',
    },
    {
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.04.27_PM_7bc4d8d1.jpeg',
      title: 'Shelter Care Space',
    },
  ];
  const day2ExtraPhotos: MediaAsset[] = [
    {
      id: 'day2-gallery-briefing',
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.01.25_PM_22fca084.jpeg',
      mediaType: 'image',
      title: 'Field Discussion & Coordination',
      caption:
        'Students discussing field observations and coordination with team members prior to the interview.',
      altText:
        'Students engaged in discussion beside a white vehicle during Day 02 field visit',
      description:
        'Day 02 field briefing and preparation before recording the founder’s vision.',
      category: 'Field Visits',
      journeyDay: 2,
      dateLabel: 'Day 02',
      isPlaceholder: false,
      aspectRatio: '3:2',
      objectPosition: 'custom',
      focalX: 50,
      focalY: 36,
      objectFit: 'cover',
      zoom: 1,
      cornerRadius: 'rounded',
      displayOrder: 2,
      isFeatured: false,
      isPublished: true,
      createdAt: '',
    },
    {
      id: 'day2-gallery-land',
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.02.13_PM_cf222849.jpeg',
      mediaType: 'image',
      title: 'Surveying the Future Shelter Space',
      caption:
        'Ms. Amarjeet Kaur observing the open natural grounds envisioned for future animal care.',
      altText:
        'Ms. Amarjeet Kaur standing before green open land at sunset on Day 02',
      description:
        'Documenting the founder’s outlook and long-term vision for open shelter space.',
      category: 'Founder & Team',
      journeyDay: 2,
      dateLabel: 'Day 02',
      isPlaceholder: false,
      aspectRatio: '3:2',
      objectPosition: 'custom',
      focalX: 45,
      focalY: 60,
      objectFit: 'cover',
      zoom: 1,
      cornerRadius: 'rounded',
      displayOrder: 3,
      isFeatured: false,
      isPublished: true,
      createdAt: '',
    },
    {
      id: 'day2-gallery-interview',
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.02.13_PM__1__4a030440.jpeg',
      mediaType: 'image',
      title: 'Recording the Founder’s Story',
      caption:
        'Student capturing Ms. Amarjeet Kaur speaking about the origins of People’s Peace Foundation.',
      altText:
        'Student filming Ms. Amarjeet Kaur sharing her story outdoors on Day 02',
      description:
        'On-camera interview documenting the founder’s motivation and welfare journey.',
      category: 'Founder & Team',
      journeyDay: 2,
      dateLabel: 'Day 02',
      isPlaceholder: false,
      aspectRatio: '3:2',
      objectPosition: 'custom',
      focalX: 52,
      focalY: 48,
      objectFit: 'cover',
      zoom: 1,
      cornerRadius: 'rounded',
      displayOrder: 4,
      isFeatured: false,
      isPublished: true,
      createdAt: '',
    },
    {
      id: 'day2-gallery-site',
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.02.14_PM_1b5a5087.jpeg',
      mediaType: 'image',
      title: 'Evening Field Site Documentation',
      caption:
        'Wide view of the field visit location as the student team documents the evening session.',
      altText:
        'Wide shot of the outdoor field visit location during Day 02 documentation',
      description:
        'Wide environmental frame capturing the Day 02 field documentation session.',
      category: 'Field Visits',
      journeyDay: 2,
      dateLabel: 'Day 02',
      isPlaceholder: false,
      aspectRatio: '3:2',
      objectPosition: 'custom',
      focalX: 50,
      focalY: 54,
      objectFit: 'cover',
      zoom: 1,
      cornerRadius: 'rounded',
      displayOrder: 5,
      isFeatured: false,
      isPublished: true,
      createdAt: '',
    },
    {
      id: 'day2-gallery-group',
      filePath:
        '/assets/aistudio/WhatsApp_Image_2026-11-14_at_9.56.30_PM_a7b57a5e.jpeg',
      mediaType: 'image',
      title: 'Student Team with Ms. Amarjeet Kaur',
      caption:
        'Group photograph of the student project cohort with Ms. Amarjeet Kaur after the Day 02 session.',
      altText:
        'Student project team posing outdoors with founder Ms. Amarjeet Kaur',
      description:
        'Closing group photograph with Ms. Amarjeet Kaur following the Day 02 interview.',
      category: 'Founder & Team',
      journeyDay: 2,
      dateLabel: 'Day 02',
      isPlaceholder: false,
      aspectRatio: '3:2',
      objectPosition: 'custom',
      focalX: 50,
      focalY: 34,
      objectFit: 'cover',
      zoom: 1,
      cornerRadius: 'rounded',
      displayOrder: 6,
      isFeatured: false,
      isPublished: true,
      createdAt: '',
    },
  ];
  const dayPhotos =
    day.dayNumber === 1
      ? [
          ...baseDayPhotos,
          ...day1ExtraGallerySpecs
            .map((spec) => {
              const found = data.mediaAssets.find(
                (m) =>
                  m.mediaType === 'image' &&
                  m.filePath === spec.filePath &&
                  !baseDayPhotos.some((b) => b.id === m.id)
              );
              return found ? { ...found, title: spec.title } : null;
            })
            .filter((m): m is NonNullable<typeof m> => Boolean(m)),
        ]
      : day.dayNumber === 2
      ? [...baseDayPhotos, ...day2ExtraPhotos]
      : baseDayPhotos;

  const day6NarrativeMedia: MediaAsset = {
    id: 'day6-section2-vaccination-camp',
    filePath:
      '/assets/aistudio/WhatsApp_Image_2026-11-15_at_10.32.13_AM_3b315ce0.jpeg',
    mediaType: 'image',
    title: 'Day 06 — Street Animal Vaccination Camp',
    caption:
      'Ms. Amarjeet Kaur, veterinary doctors, and volunteers preparing vaccines and medical supplies at the field vaccination setup.',
    altText:
      'Ms. Amarjeet Kaur seated beside veterinary doctors and volunteers at an outdoor vaccination table with vaccine cooler box',
    description:
      'Outdoor street animal vaccination camp documentation for Day 06.',
    category: 'Animal Care',
    journeyDay: 6,
    dateLabel: 'Day 06',
    isPlaceholder: false,
    aspectRatio: '3:2',
    objectPosition: 'custom',
    focalX: 50,
    focalY: 54,
    objectFit: 'cover',
    zoom: 1,
    cornerRadius: 'rounded',
    displayOrder: 1,
    isFeatured: false,
    isPublished: true,
    createdAt: '',
  };

  const prevDay = data.journeyDays.find((d) => d.dayNumber === day.dayNumber - 1);
  const nextDay = data.journeyDays.find((d) => d.dayNumber === day.dayNumber + 1);

  return (
    <div className="pt-24 md:pt-28 bg-[#F7F5ED]">
      {/* A. Day Header */}
      <section className="py-12 md:py-16 border-b border-[#173D32]/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#B99A62] tabular-nums">
              FIELD JOURNAL · DAY {String(day.dayNumber).padStart(2, '0')}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-medium text-[#173D32] text-balance leading-tight">
              {day.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#344B37]">
              <span>{day.date}</span>
              <span aria-hidden="true">·</span>
              <span>{day.location}</span>
              {day.isPlaceholder && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="italic text-[#292D29]/60">
                    Placeholder entry — editable in Admin
                  </span>
                </>
              )}
            </div>
            <p className="text-base md:text-lg text-[#292D29]/85 leading-relaxed pt-2">
              {day.introduction}
            </p>
          </div>
        </div>
      </section>

      {/* B. Experience and Observations */}
      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div
              className={`lg:col-span-6 space-y-4 ${
                day.imagePosition === 'left' ? 'lg:order-2' : 'lg:order-1'
              }`}
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                Experience &amp; Field Notes
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#173D32]">
                Day {String(day.dayNumber).padStart(2, '0')} Narrative
              </h2>
              <div className="text-base text-[#292D29]/85 leading-relaxed whitespace-pre-line drop-cap">
                {day.experience}
              </div>
            </div>

            <div
              className={`lg:col-span-6 ${
                day.imagePosition === 'left' ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              <MediaFrame
                asset={
                  day.dayNumber === 6
                    ? day6NarrativeMedia
                    : featuredMedia || dayPhotos[0]
                }
                overrideAspectRatio="3:2"
                className="shadow-lg border border-[#173D32]/10"
                fallbackTitle={`Day 0${day.dayNumber} Primary Photograph`}
                fallbackHint="Upload or assign a featured photo for this day in Admin"
              />
            </div>
          </div>
        </div>
      </section>

      {/* C. Photo Gallery */}
      <section className="bg-[#F7F5ED] py-16 md:py-24 border-t border-[#173D32]/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="mb-10 space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
              Visual Record
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#173D32]">
              Day {String(day.dayNumber).padStart(2, '0')} Photographs
            </h2>
          </div>

          {dayPhotos.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#E9E3D5]/60 border border-[#173D32]/10 text-center space-y-2">
              <p className="font-serif text-xl text-[#173D32]">
                No Photographs Assigned Yet
              </p>
              <p className="text-sm text-[#292D29]/70">
                Upload photographs in Admin → Photo Gallery and assign them to Day{' '}
                {String(day.dayNumber).padStart(2, '0')}.
              </p>
            </div>
          ) : day.galleryLayout === 'full-width' ? (
            <div className="space-y-8">
              {dayPhotos.map((item, idx) => (
                <figure key={item.id} className="space-y-2">
                  <MediaFrame
                    asset={item}
                    overrideAspectRatio="16:9"
                    hoverZoom
                    onClick={() => setLightboxIdx(idx)}
                  />
                  <figcaption className="text-xs text-[#292D29]/75">
                    {item.title} {item.caption ? `— ${item.caption}` : ''}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : day.galleryLayout === 'two-column' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dayPhotos.map((item, idx) => (
                <figure key={item.id} className="space-y-2">
                  <MediaFrame
                    asset={item}
                    overrideAspectRatio="3:2"
                    hoverZoom
                    onClick={() => setLightboxIdx(idx)}
                  />
                  <figcaption className="text-xs text-[#292D29]/75">
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : day.galleryLayout === 'portrait' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dayPhotos.map((item, idx) => (
                <figure key={item.id} className="space-y-2">
                  <MediaFrame
                    asset={item}
                    overrideAspectRatio="4:5"
                    hoverZoom
                    onClick={() => setLightboxIdx(idx)}
                  />
                  <figcaption className="text-xs text-[#292D29]/75">
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : day.dayNumber === 3 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <figure className="lg:col-span-5 space-y-2">
                <MediaFrame
                  asset={dayPhotos[0]}
                  overrideAspectRatio="4:5"
                  hoverZoom
                  onClick={() => setLightboxIdx(0)}
                />
                <figcaption className="text-xs text-[#292D29]/75">
                  {dayPhotos[0].title}
                </figcaption>
              </figure>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {dayPhotos.slice(1).map((item, idx) => (
                  <figure key={item.id} className="space-y-2">
                    <MediaFrame
                      asset={item}
                      overrideAspectRatio="3:2"
                      hoverZoom
                      onClick={() => setLightboxIdx(idx + 1)}
                    />
                    <figcaption className="text-xs text-[#292D29]/75">
                      {item.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : day.galleryLayout === 'featured' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8">
                <MediaFrame
                  asset={dayPhotos[0]}
                  overrideAspectRatio="16:9"
                  hoverZoom
                  onClick={() => setLightboxIdx(0)}
                />
              </div>
              <div className="md:col-span-4 grid grid-cols-1 gap-4">
                {dayPhotos.slice(1).map((item, idx) => (
                  <MediaFrame
                    key={item.id}
                    asset={item}
                    overrideAspectRatio="3:2"
                    hoverZoom
                    onClick={() => setLightboxIdx(idx + 1)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {dayPhotos.map((item, idx) => (
                <figure key={item.id} className="break-inside-avoid space-y-2">
                  <MediaFrame
                    asset={item}
                    hoverZoom
                    onClick={() => setLightboxIdx(idx)}
                  />
                  <figcaption className="text-xs text-[#292D29]/75">
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {dayVideos.length > 0 && (
            <div className="mt-14 pt-12 border-t border-[#173D32]/12 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                  Field Video Documentation
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#173D32]">
                  Day {String(day.dayNumber).padStart(2, '0')} Field Videos
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dayVideos.map((vid) => (
                  <div
                    key={vid.id}
                    onClick={() => setActiveVideo(vid)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveVideo(vid);
                      }
                    }}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#173D32]/10 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-video bg-[#E9E3D5] overflow-hidden">
                      <video
                        src={`${vid.filePath}#t=0.5`}
                        preload="metadata"
                        muted
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-[#F7F5ED] text-[#173D32] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <Play className="w-5 h-5 ml-0.5 fill-current" />
                        </div>
                      </div>
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#B99A62]">
                        {vid.category} · Day {String(day.dayNumber).padStart(2, '0')}
                      </p>
                      <h4 className="font-serif text-xl text-[#173D32]">
                        {vid.title}
                      </h4>
                      {vid.caption && (
                        <p className="text-xs text-[#292D29]/75 leading-relaxed">
                          {vid.caption}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* D. Key Learnings */}
      <section className="bg-[#E9E3D5] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="mb-10 space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#344B37]">
              Key Learnings
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#173D32]">
              Academic &amp; Field Takeaways
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01.',
                heading: 'What We Observed',
                body: day.observations,
              },
              {
                num: '02.',
                heading: 'What We Learned',
                body: day.learnings,
              },
              {
                num: '03.',
                heading:
                  day.dayNumber === 3 ||
                  day.dayNumber === 4 ||
                  day.dayNumber === 5 ||
                  day.dayNumber === 6
                    ? 'Management Perspective'
                    : 'Management Concepts We Understood',
                body: day.managementConcepts,
              },
            ].map((card) => {
              const lines = card.body
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean);
              const isBulletList =
                lines.length > 0 && lines.every((l) => l.startsWith('- '));

              return (
                <div
                  key={card.num}
                  className="bg-[#FFFFFF] p-7 rounded-2xl border border-[#173D32]/10 space-y-3"
                >
                  <p className="font-mono text-xs text-[#B99A62] tabular-nums">
                    {card.num}
                  </p>
                  <h3 className="font-serif text-2xl text-[#173D32]">
                    {card.heading}
                  </h3>
                  {isBulletList ? (
                    <ul className="space-y-2.5 text-sm text-[#292D29]/85 leading-relaxed pt-1">
                      {lines.map((line, i) => {
                        const text = line.replace(/^-\s*/, '').replace(/\*\*/g, '');
                        const colonIdx = text.indexOf(':');
                        const hasPrefix = colonIdx > 0 && colonIdx < 42;
                        return (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B99A62] shrink-0"
                            />
                            <span>
                              {hasPrefix ? (
                                <>
                                  <strong className="font-semibold text-[#173D32]">
                                    {text.slice(0, colonIdx + 1)}
                                  </strong>
                                  {text.slice(colonIdx + 1)}
                                </>
                              ) : (
                                text
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="text-sm text-[#292D29]/80 leading-relaxed whitespace-pre-line">
                      {card.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Personal Reflection */}
      <section className="bg-[#173D32] text-[#F7F5ED] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
            Personal Reflection
          </p>
          <blockquote className="font-serif italic text-2xl md:text-3xl text-white leading-relaxed whitespace-pre-line">
            “{day.reflection}”
          </blockquote>
        </div>
      </section>

      {/* G. Page Navigation */}
      <section className="bg-[#F7F5ED] py-10 border-t border-[#173D32]/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4 text-sm font-medium">
          {prevDay ? (
            <Link
              to={`/journey/${prevDay.slug}`}
              className="inline-flex items-center gap-2 text-[#173D32] hover:text-[#344B37] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Day</span>
            </Link>
          ) : (
            <span className="text-[#292D29]/35">Start of Journal</span>
          )}

          <Link
            to="/journey"
            className="px-4 py-2 rounded-lg bg-[#E9E3D5] text-[#173D32] hover:bg-[#173D32] hover:text-[#F7F5ED] transition-colors"
          >
            All Days
          </Link>

          {nextDay ? (
            <Link
              to={`/journey/${nextDay.slug}`}
              className="inline-flex items-center gap-2 text-[#173D32] hover:text-[#344B37] transition-colors"
            >
              <span>Next Day</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="text-[#292D29]/35">End of Journal</span>
          )}
        </div>
      </section>

      <ImageLightbox
        items={dayPhotos}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelectIndex={(idx) => setLightboxIdx(idx)}
      />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
};
