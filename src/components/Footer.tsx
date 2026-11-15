import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

export const Footer: React.FC = () => {
  const { data } = useCms();
  const settings = data?.siteSettings;
  const ngo = data?.ngoProfile;

  const socials = settings?.socialLinks;
  const hasAnySocial = Boolean(
    socials?.instagram || socials?.facebook || socials?.youtube || socials?.website
  );

  return (
    <footer className="bg-[#173D32] text-[#F7F5ED] border-t border-[#B99A62]/20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#F7F5ED]">
              {settings?.siteTitle || "People's Peace Foundation — A Journey of Service"}
            </h2>
            <p className="text-sm text-[#F7F5ED]/75 leading-relaxed max-w-md">
              {settings?.footerDescription}
            </p>
            <p className="text-xs text-[#B99A62] tracking-wide uppercase">
              {settings?.locationText || ngo?.location || 'Jabalpur, Madhya Pradesh'}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-[#B99A62]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F5ED]/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About the Foundation
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-white transition-colors">
                  Our Seven-Day Journey
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/project" className="hover:text-white transition-colors">
                  Project Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-[#B99A62]">
              Project Contact &amp; Notes
            </h3>
            <div className="text-sm text-[#F7F5ED]/80 space-y-2">
              <p>{settings?.contactAddress || 'Gohalpur, Jabalpur, Madhya Pradesh'}</p>
              <p>{settings?.contactEmail || 'soumkkhurasiya9300@gmail.com'}</p>
              <p>{settings?.contactPhone || '6263224740'}</p>
            </div>

            {hasAnySocial && (
              <div className="pt-3 flex flex-wrap gap-4 text-xs uppercase tracking-wider text-[#B99A62]">
                {socials?.instagram && (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {socials?.facebook && (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {socials?.youtube && (
                  <a
                    href={socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    YouTube
                  </a>
                )}
                {socials?.website && (
                  <a
                    href={socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Website
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F7F5ED]/65 leading-relaxed">
          <p className="max-w-3xl">{settings?.disclaimer}</p>
          <p className="shrink-0">{settings?.copyrightText}</p>
        </div>
      </div>
    </footer>
  );
};
