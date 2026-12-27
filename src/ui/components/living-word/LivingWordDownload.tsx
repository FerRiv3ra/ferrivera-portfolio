import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { lato } from '@/ui/fonts';

type Lang = 'en' | 'es';

const APP_STORE_URL = 'https://apps.apple.com/app/id6850181005';
const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.ferrivera.livingword';

const CONTENT = {
  en: {
    path: '/living-word',
    name: 'Living Word',
    title: 'Turn a Bible verse into an image to share',
    intro:
      'Open the app and a verse is waiting for you. Share it as it is, or choose any passage and pick the background and typeface.',
    buttons: { ios: 'Download on the', android: 'Get it on' },
    details:
      'Free, with ads. No account needed. The whole Bible is inside the app: World English Bible in English and Reina-Valera 1909 in Spanish.',
    screenshotAlt:
      'Living Word home screen with a verse on a blue card and buttons to share it or get another',
    privacy: { label: 'Privacy policy', href: '/living-word/privacy' },
    otherLanguage: { label: 'Ver en español', href: '/palabra-viva' },
  },
  es: {
    path: '/palabra-viva',
    name: 'Palabra Viva',
    title: 'Convierte un versículo de la Biblia en una imagen para compartir',
    intro:
      'Abre la app y ya hay un versículo esperándote. Compártelo tal cual, o elige cualquier pasaje y cambia el fondo y la tipografía.',
    buttons: { ios: 'Descargar en', android: 'Disponible en' },
    details:
      'Gratis, con anuncios. Sin crear una cuenta. La Biblia completa viene dentro de la app: Reina-Valera 1909 en español y World English Bible en inglés.',
    screenshotAlt:
      'Pantalla de inicio de Palabra Viva con un versículo en una tarjeta azul y botones para compartirlo o ver otro',
    privacy: {
      label: 'Política de privacidad',
      href: '/living-word/privacidad',
    },
    otherLanguage: { label: 'View in English', href: '/living-word' },
  },
};

export const livingWordMetadata = (lang: Lang): Metadata => {
  const { name, title, intro, path } = CONTENT[lang];

  return {
    metadataBase: new URL('https://ferriv3ra.dev'),
    title: `${name}: ${title}`,
    description: intro,
    alternates: {
      canonical: path,
      languages: { en: CONTENT.en.path, es: CONTENT.es.path },
    },
    openGraph: {
      type: 'website',
      siteName: name,
      title,
      description: intro,
      url: path,
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      images: [
        { url: `/living-word/share-${lang}.png`, width: 1024, height: 500 },
      ],
    },
    twitter: { card: 'summary_large_image' },
  };
};

const StoreButton = ({
  href,
  label,
  store,
}: {
  href: string;
  label: string;
  store: string;
}) => (
  <a
    href={href}
    className="flex flex-1 flex-col items-center justify-center rounded-xl bg-[#8B5A2B] px-4 py-3 text-white transition-colors hover:bg-[#A06A36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
  >
    <span className="whitespace-nowrap text-sm">{label}</span>
    <span className="whitespace-nowrap text-xl font-bold leading-tight">
      {store}
    </span>
  </a>
);

/** Download page for the app: the one link that works for both stores. */
export const LivingWordDownload = ({ lang }: { lang: Lang }) => {
  const content = CONTENT[lang];

  return (
    <main
      lang={lang}
      className={`${lato.className} container mx-auto grid max-w-5xl items-center gap-12 px-5 pb-16 pt-28 text-[#C6C6C6] lg:grid-cols-[1fr_320px] lg:gap-20`}
    >
      <div>
        <div className="flex items-center gap-3">
          <Image
            src="/living-word/icon.webp"
            alt=""
            width={56}
            height={56}
            className="rounded-xl"
            priority
          />
          <p className="text-xl font-bold text-white" translate="no">
            {content.name}
          </p>
        </div>

        <h1 className="mt-6 text-balance text-3xl font-bold leading-tight text-white lg:text-5xl lg:leading-tight">
          {content.title}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">{content.intro}</p>

        <div className="mt-8 flex max-w-md flex-wrap gap-3">
          <StoreButton
            href={APP_STORE_URL}
            label={content.buttons.ios}
            store="App Store"
          />
          <StoreButton
            href={PLAY_URL}
            label={content.buttons.android}
            store="Google Play"
          />
        </div>

        <p className="mt-6 max-w-xl leading-relaxed text-[#A3A3A3]">
          {content.details}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#A3A3A3]">
          {[content.privacy, content.otherLanguage].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="py-1 underline underline-offset-2 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <Image
        src={`/living-word/home-${lang}.webp`}
        alt={content.screenshotAlt}
        width={640}
        height={1396}
        sizes="(min-width: 1024px) 320px, 280px"
        className="mx-auto h-auto w-[280px] rounded-[32px] lg:w-[320px]"
        priority
      />
    </main>
  );
};
