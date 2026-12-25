import { Card } from '@/components/ui/neu/card';
import LiteYouTube from './LiteYouTube';

export default function VideoReviews({ videos, priority }: { videos: { youtubeId: string; title: string }[]; priority?: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((v, i) => (
        <Card key={v.youtubeId} className="reveal gap-2 p-3 [--neu-depth:0.6]">
          <LiteYouTube id={v.youtubeId} title={v.title} priority={priority && i === 0} />
          <p className="px-1 text-sm text-(--neu-text-muted)">{v.title}</p>
        </Card>
      ))}
    </div>
  );
}
