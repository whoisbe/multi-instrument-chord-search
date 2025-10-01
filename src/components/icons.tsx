import { ComponentPropsWithoutRef } from 'react';
type _svgProp = ComponentPropsWithoutRef<'svg'>;

export function GithubIcon({ ...svgProps }: _svgProp) {
  return (
    <svg
      stroke='currentColor'
      fill='currentColor'
      strokeWidth='0'
      viewBox='0 0 496 512'
      height='1em'
      width='1em'
      xmlns='http://www.w3.org/2000/svg'
      {...svgProps}
    >
      <path d='M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2-1.3 3.6-4.3 3.2-3-.4-5.2-2.9-4.9-5.9.2-2.8 2.9-4.9 5.9-4.6l3.9.4zm0 0c2.9.7 4.9 2.6 4.6 4.9-.3 2 1.3 3.6 4.3 3.2 3-.4 5.2-2.9 4.9-5.9-.2-2.8-2.9-4.9-5.9-4.6l-3.9.4z' />
    </svg>
  );
}

export function NextJSIcon({ ...svgProps }: _svgProp) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      fill='none'
      viewBox='0 0 180 180'
      height='1em'
      width='1em'
      {...svgProps}
    >
      <mask
        id='mask0_408_134'
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x='0'
        y='0'
        width='180'
        height='180'
      >
        <circle cx='90' cy='90' r='90' fill='black' />
      </mask>
      <g mask='url(#mask0_408_134)'>
        <circle
          cx='90'
          cy='90'
          r='90'
          fill='black'
          stroke='currentColor'
          strokeWidth='0'
        />
        <path
          d='m149.508 157.52-69.142-75.597v59.938h-12.558v-82.27h13.905l69.142 75.597v-59.938h12.558v82.27h-13.905z'
          fill='url(#paint0_linear_408_134)'
        />
        <rect
          x='121'
          y='48'
          width='3'
          height='60'
          fill='url(#paint1_linear_408_134)'
        />
      </g>
      <defs>
        <linearGradient
          id='paint0_linear_408_134'
          x1='109'
          y1='116.5'
          x2='144.5'
          y2='160.5'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='white' />
          <stop offset='1' stopColor='white' stopOpacity='0' />
        </linearGradient>
        <linearGradient
          id='paint1_linear_408_134'
          x1='121.5'
          y1='48'
          x2='121.5'
          y2='108'
          gradientUnits='userSpaceOnUse'
        >
          <stop stopColor='white' />
          <stop offset='1' stopColor='white' stopOpacity='0' />
        </linearGradient>
      </defs>
    </svg>
  );
}