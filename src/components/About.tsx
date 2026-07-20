'use client';

import { useTranslations } from 'next-intl';

export default function About() {
  const t = useTranslations('About');

  const stats = [
    {
      count: t('projectsCount'),
      label: t('projectsLabel'),
    },
    {
      count: t('certificatesCount'),
      label: t('certificatesLabel'),
    },
    {
      count: t('experienceCount'),
      label: t('experienceLabel'),
    },
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold font-josefin mb-12 text-center">
          {t('title')}
        </h2>

        <div className="space-y-10">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('description')}
            </p>

            <div className="flex justify-center">
              <a
                href="/CV-MaseratiAlberto.pdf"
                download="CV-MaseratiAlberto.pdf"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors font-medium"
              >
                {t('downloadCV')}
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="min-h-[10rem] p-6 rounded-lg bg-white dark:bg-gray-900 shadow-lg hover:shadow-xl transition-shadow text-center flex flex-col"
              >
                <div className="flex-1 flex items-center justify-center">
                  <div
                    className={`font-bold font-josefin text-primary leading-snug break-normal ${
                      index === 2 ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-3xl'
                    }`}
                  >
                    {stat.count}
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 pt-4">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
