import {
  LivingWordDownload,
  livingWordMetadata,
} from '@/ui/components/living-word/LivingWordDownload';

export const metadata = livingWordMetadata('es');

export default function PalabraVivaPage() {
  return <LivingWordDownload lang="es" />;
}
