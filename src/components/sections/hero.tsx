import { useTranslations } from 'next-intl';
import { ResumeButton } from '@/components/common/resume-button';
import { EmailButton } from '@/components/common/email-button';
import { BLOG_URL, GITHUB_URL } from '@/lib/site';

type HeroStat = {
  value: string;
  label: string;
  detail: string;
  target: string;
};

/**
 * Who she is, in one screen: name and role on the left, what she does and the
 * actions on the right, then four figures that each open their project.
 */
export function Hero() {
  const t = useTranslations('hero');
  const stats = t.raw('stats') as HeroStat[];
  const [rolePrefix, roleSuffix] = t('role').split('×');

  return (
    <section id='top' className='hero' aria-labelledby='hero-name'>
      <div className='frame grid12 hero__grid'>
        <div className='hero__id'>
          <h1 id='hero-name' className='hero__name rise rise--1'>
            {t('name')}
          </h1>
          <p className='hero__role rise rise--2'>
            {rolePrefix}
            {roleSuffix !== undefined && <mark>× {roleSuffix.trim()}</mark>}
          </p>
        </div>

        <div className='hero__side'>
          <p className='hero__desc rise rise--3'>{t('description')}</p>
          <div className='hero__actions rise rise--4'>
            <a className='btn' href='#projects'>
              {t('viewProjects')}
            </a>
            <ResumeButton className='btn'>
              {t('downloadResume')}
              <small>PDF</small>
            </ResumeButton>
            <span className='hero__links'>
              <a
                className='textlink'
                href={GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
              >
                {t('viewGithub')}
              </a>
              <a
                className='textlink'
                href={BLOG_URL}
                target='_blank'
                rel='noopener noreferrer'
              >
                {t('viewBlog')}
              </a>
              <EmailButton label={t('sendEmail')} />
            </span>
          </div>
        </div>

        <ul className='hero__stats rise rise--4' aria-label={t('statsLabel')}>
          {stats.map((stat) => (
            <li key={stat.target}>
              <a href={`#${stat.target}`} aria-haspopup='dialog'>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <small>{stat.detail}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
