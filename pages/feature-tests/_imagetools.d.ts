// vite-imagetools query imports used by image-pipeline.tsx resolve to URL strings.
declare module '*as=srcset' {
  const srcset: string
  export default srcset
}
declare module '*format=webp' {
  const src: string
  export default src
}
