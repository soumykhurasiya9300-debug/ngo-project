import React from 'react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';

export const ProjectPage: React.FC = () => {
  const { data, getMediaById } = useCms();
  if (!data) return null;

  const { projectDoc, customBlocks } = data;
  const studentPhoto = getMediaById(projectDoc.studentImageId);
  const projectBlocks = customBlocks.filter((b) => b.page === 'project');

  return (
    <div className="pt-28 pb-24 bg-[#F7F5ED] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Header */}
        <header className="max-w-4xl space-y-4 pb-12 border-b border-[#173D32]/12">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
            Academic Field Report
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-medium text-[#173D32] text-balance">
            Project Documentation
          </h1>
          <p className="text-base md:text-lg text-[#292D29]/80 leading-relaxed">
            Structured BBA Community Service Field Project report documenting our seven-day engagement with People&apos;s Peace Foundation in Jabalpur, Madhya Pradesh.
          </p>
        </header>

        {/* Academic Metadata Table */}
        <section className="my-10 bg-white rounded-2xl border border-[#173D32]/10 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 lg:col-span-3">
              <MediaFrame
                asset={studentPhoto}
                overrideAspectRatio="4:5"
                overrideRadius="rounded"
                fallbackTitle={projectDoc.studentNames}
                fallbackHint="Student submission portrait"
                className="border border-[#173D32]/12 shadow-sm max-w-[240px] mx-auto md:mx-0"
              />
            </div>

            <div className="md:col-span-8 lg:col-span-9 space-y-5">
              <div className="border-b border-[#173D32]/10 pb-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                  Project Submitted By
                </p>
                <h2 className="font-serif text-2xl text-[#173D32] mt-1">
                  Academic Submission Details
                </h2>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                    College / Institute
                  </dt>
                  <dd className="mt-1 font-medium text-[#173D32]">
                    {projectDoc.collegeName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                    Course / Program
                  </dt>
                  <dd className="mt-1 font-medium text-[#173D32]">
                    {projectDoc.courseName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                    Project Duration
                  </dt>
                  <dd className="mt-1 font-medium text-[#173D32]">
                    {projectDoc.projectDuration}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                    Student Team
                  </dt>
                  <dd className="mt-1 font-medium text-[#173D32]">
                    {projectDoc.studentNames}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                    Faculty Coordinator
                  </dt>
                  <dd className="mt-1 font-medium text-[#173D32]">
                    {projectDoc.facultyCoordinator}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#344B37]/75">
                    Submission Date
                  </dt>
                  <dd className="mt-1 font-medium text-[#173D32]">
                    {projectDoc.submissionDate}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Asymmetric Reading Canvas + Sticky Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 bg-[#E9E3D5]/70 rounded-2xl p-6 border border-[#173D32]/10 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#344B37]">
                Contents
              </p>
              <nav className="space-y-1.5">
                {projectDoc.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.key}`}
                    className="flex items-center gap-2.5 text-sm text-[#292D29]/80 hover:text-[#173D32] py-1 transition-colors"
                  >
                    <span className="font-mono text-xs text-[#B99A62] tabular-nums">
                      {sec.number}.
                    </span>
                    <span>{sec.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-8">
            {projectDoc.sections.map((sec) => (
              <article
                id={sec.key}
                key={sec.id}
                className="scroll-mt-28 bg-white rounded-2xl p-7 md:p-9 border border-[#173D32]/10 space-y-3"
              >
                <p className="font-mono text-xs text-[#B99A62] tabular-nums">
                  Section {sec.number}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#173D32]">
                  {sec.title}
                </h2>
                <p className="text-base text-[#292D29]/85 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
              </article>
            ))}

            {projectBlocks.map((b) => (
              <article
                key={b.id}
                className="bg-white rounded-2xl p-7 md:p-9 border border-[#173D32]/10 space-y-3"
              >
                <h2 className="font-serif text-2xl font-medium text-[#173D32]">
                  {b.heading}
                </h2>
                <p className="text-base text-[#292D29]/85 leading-relaxed whitespace-pre-line">
                  {b.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
