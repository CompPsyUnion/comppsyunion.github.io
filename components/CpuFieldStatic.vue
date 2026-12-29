<template>
  <!-- Static stand-in for the canvas field: server render, no-JS visitors and
       the frame before <ClientOnly> mounts. Same glyph language, fixed layout. -->
  <svg
    class="cpu-field-static"
    viewBox="0 0 1440 820"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <g
      fill="none"
      stroke="#f7d447"
      stroke-linecap="square"
      stroke-linejoin="miter"
      stroke-width="5"
    >
      <path d="M1180 150 l-52 -40 l52 -40" opacity="0.32" />
      <path d="M1290 560 l52 -40 l-52 -40" opacity="0.26" />
      <path d="M980 690 l-44 -34 l44 -34" opacity="0.2" />
      <rect x="1330" y="250" width="36" height="36" opacity="0.22" />
      <rect x="1050" y="330" width="24" height="24" opacity="0.16" />
    </g>
    <g fill="#f7d447">
      <path d="M1240 400 l44 -32 l-8 64 z" opacity="0.4" />
      <path d="M900 110 l36 -26 l-6 52 z" opacity="0.3" />
      <path d="M1395 690 l32 -24 l-6 46 z" opacity="0.24" />
    </g>
  </svg>
</template>

<style scoped>
.cpu-field-static {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
