import React from 'react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';

export const TeamPage: React.FC = () => {
  const { data, getMediaById } = useCms();
  if (!data) return null;

  const founders = data.teamMembers.filter((t) => t.group === 'founder');
  const ngoMembers = data.teamMembers.filter((t) => t.group === 'ngo');

  const renderGroup = (
    title: string,
    subtitle: string,
    members: typeof data.teamMembers,
    emptyText: string
  ) => (
    <section className="space-y-6">
      <div className="border-b border-[#173D32]/12 pb-3">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
          {subtitle}
        </p>
        <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#173D32] mt-1">
          {title}
        </h2>
      </div>

      {members.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#E9E3D5]/55 border border-[#173D32]/10 text-sm text-[#292D29]/75">
          {emptyText}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {members.map((member) => {
            const img = getMediaById(member.imageId);
            return (
              <article
                key={member.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#173D32]/12 shadow-sm flex flex-col"
              >
                <div className="w-full bg-[#E9E3D5]/40">
                  <MediaFrame
                    asset={img}
                    overrideAspectRatio="4:5"
                    overrideRadius="square"
                    fallbackTitle={member.name}
                    fallbackHint="Upload profile photograph via Admin → Team Management"
                  />
                </div>
                <div className="p-6 border-t border-[#173D32]/10 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B99A62]">
                      {member.designation}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#173D32] leading-snug">
                      {member.name}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-[#173D32]/10 space-y-2.5 text-sm">
                    {member.responsibility && (
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#292D29]/55">
                          Role &amp; Department
                        </p>
                        <p className="text-xs font-medium text-[#344B37] mt-0.5">
                          {member.responsibility}
                        </p>
                      </div>
                    )}
                    {member.bio && (
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#292D29]/55">
                          Details
                        </p>
                        <p className="text-sm text-[#292D29]/80 leading-relaxed mt-0.5">
                          {member.bio}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );

  return (
    <div className="pt-28 pb-24 bg-[#F7F5ED] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 space-y-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
            People &amp; Team
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-medium text-[#173D32]">
            The People Behind the Work
          </h1>
          <p className="text-base text-[#292D29]/80 leading-relaxed">
            Profiles of the foundation&apos;s leadership and dedicated functional team members across social media, digital operations, animal medical care, and reporting. Member portraits and details are managed via the admin dashboard.
          </p>
        </div>

        {renderGroup(
          'Founder',
          'Leadership',
          founders,
          'Founder profile can be managed from Admin → Team Management.'
        )}

        {renderGroup(
          'NGO Team Members',
          'Foundation Staff & Role Handlers',
          ngoMembers,
          'No confirmed NGO team members have been added yet. Add verified profiles in Admin → Team Management.'
        )}
      </div>
    </div>
  );
};
