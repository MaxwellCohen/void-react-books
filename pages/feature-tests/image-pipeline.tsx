// vite-imagetools turns query imports into resized avif/webp files at build time.
import avifSrcset from './_assets/cover.jpg?w=320;640;960&format=avif&as=srcset'
import webpSrcset from './_assets/cover.jpg?w=320;640;960&format=webp&as=srcset'
import fallback from './_assets/cover.jpg?w=640&format=webp'

export const layout = '!ft'

// The offscreen copy asks for a wider candidate, so the test can tell whether it was fetched early.
function Cover({ lazy, testId }: { lazy: boolean; testId: string }) {
  const sizes = lazy ? '960px' : '320px'
  return (
    <picture>
      <source sizes={sizes} srcSet={avifSrcset} type="image/avif" />
      <img
        alt="Generated cover"
        data-testid={testId}
        decoding="async"
        fetchPriority={lazy ? 'auto' : 'high'}
        height={480}
        loading={lazy ? 'lazy' : 'eager'}
        sizes={sizes}
        src={fallback}
        srcSet={webpSrcset}
        width={320}
      />
    </picture>
  )
}

export default function ImagePipelinePage() {
  return (
    <main>
      <h1>image-pipeline</h1>
      <Cover lazy={false} testId="hero" />
      <div style={{ height: '3000px' }}>Spacer so the next image starts offscreen.</div>
      <Cover lazy testId="offscreen" />
    </main>
  )
}
