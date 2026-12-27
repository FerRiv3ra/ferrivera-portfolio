import {
  LivingWordDownload,
  livingWordMetadata,
} from '@/ui/components/living-word/LivingWordDownload';

export const metadata = livingWordMetadata('en');

export default function LivingWordPage() {
  return <LivingWordDownload lang="en" />;
}
