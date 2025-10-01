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
      viewBox='0 0 180 180'
      width='18'
      height='1em'
      {...svgProps}
    >
      <mask
        height='180'
        id='nextjs-mask0_408_134'
        maskUnits='userSpaceOnUse'
        width='180'
        x='0'
        y='0'
        style={{ maskType: 'alpha' }}
      >
        <circle cx='90' cy='90' fill='black' r='90'></circle>
      </mask>
      <g mask='url(#nextjs-mask0_408_134)'>
        <circle cx='90' cy='90' data-circle='true' fill='black' r='90'></circle>
        <path
          d='M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z'
          fill='url(#nextjs-paint0_linear_408_134)'
        ></path>
        <rect
          fill='url(#nextjs-paint1_linear_408_134)'
          height='72'
          width='12'
          x='115'
          y='54'
        ></rect>
      </g>
      <defs>
        <linearGradient
          gradientUnits='userSpaceOnUse'
          id='nextjs-paint0_linear_408_134'
          x1='109'
          x2='144.5'
          y1='116.5'
          y2='160.5'
        >
          <stop stopColor='white'></stop>
          <stop offset='1' stopColor='white' stopOpacity='0'></stop>
        </linearGradient>
        <linearGradient
          gradientUnits='userSpaceOnUse'
          id='nextjs-paint1_linear_408_134'
          x1='121'
          x2='120.799'
          y1='54'
          y2='106.875'
        >
          <stop stopColor='white'></stop>
          <stop offset='1' stopColor='white' stopOpacity='0'></stop>
        </linearGradient>
      </defs>
    </svg>
  );
}