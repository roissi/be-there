'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Maximize2, X } from 'lucide-react';
import type { CaseStudy } from './home-types';
import s from './portfolio.module.css';

export function ProjectPreview({
  slug,
  name,
  priority = false,
}: Pick<CaseStudy, 'slug' | 'name'> & { priority?: boolean }) {
  const t = useTranslations('caseStudy');
  const dialog = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [visible, setVisible] = useState(false);
  const path = '/projects/' + slug;

  return (
    <>
      <button
        className={s.preview}
        aria-label={t('zoom') + ' · ' + name}
        aria-haspopup="dialog"
        onClick={() => {
          setDevice('desktop');
          setVisible(true);
          dialog.current?.showModal();
        }}
      >
        <Image
          src={path + '-desktop.webp'}
          width={1440}
          height={960}
          priority={priority}
          alt=""
          sizes="(max-width: 840px) 75vw, 400px"
        />
        <Image
          src={path + '-mobile.webp'}
          width={780}
          height={1688}
          priority={priority}
          alt=""
          sizes="(max-width: 840px) 20vw, 110px"
        />
        <Maximize2 size={16} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label={name}
        onClose={() => setVisible(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className={s.viewerBar}>
          <strong>{name}</strong>
          {(['desktop', 'mobile'] as const).map((mode) => (
            <button
              key={mode}
              aria-pressed={device === mode}
              onClick={() => setDevice(mode)}
            >
              {t(mode)}
            </button>
          ))}
          <button
            aria-label={t('close')}
            onClick={() => dialog.current?.close()}
          >
            <X size={21} />
          </button>
        </div>
        {visible && (
          <Image
            key={device}
            src={path + '-' + device + '.webp'}
            unoptimized
            width={device === 'desktop' ? 1440 : 780}
            height={device === 'desktop' ? 960 : 1688}
            alt={name + ' · ' + t(device)}
          />
        )}
      </dialog>
    </>
  );
}
