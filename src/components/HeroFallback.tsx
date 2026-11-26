import { useId } from "react";

export default function HeroFallback({
    className = "",
}: {
    className?: string;
}) {
    const id = useId();
    const orbit = `${id}-orbit`;
    const glass = `${id}-glass`;
    const glow = `${id}-glow`;
    const thread = `${id}-thread`;
    const clip = `${id}-clip`;

    return (
        <div
            aria-hidden='true'
            data-hero-fallback='crystal-ball'
            className={`pointer-events-none ${className}`}>
            <svg
                viewBox='0 0 560 560'
                focusable='false'
                className='absolute left-1/2 top-[9%] w-[min(88vw,48svh,30rem)] -translate-x-1/2 md:left-auto md:right-[2%] md:top-1/2 md:w-[min(47vw,75svh,40rem)] md:translate-x-0 md:-translate-y-1/2 xl:right-[5%]'>
                <defs>
                    <radialGradient id={glow}>
                        <stop stopColor='#24e7ee' stopOpacity='.19' />
                        <stop
                            offset='.56'
                            stopColor='#8b59e9'
                            stopOpacity='.16'
                        />
                        <stop offset='1' stopColor='#e630ae' stopOpacity='0' />
                    </radialGradient>
                    <radialGradient id={glass} cx='.34' cy='.27' r='.78'>
                        <stop stopColor='#376885' />
                        <stop offset='.35' stopColor='#172442' />
                        <stop offset='.7' stopColor='#101025' />
                        <stop offset='1' stopColor='#401f63' />
                    </radialGradient>
                    <linearGradient id={orbit} x2='1' y2='1'>
                        <stop stopColor='#56fff1' />
                        <stop offset='.48' stopColor='#7871eb' />
                        <stop offset='1' stopColor='#ff49c1' />
                    </linearGradient>
                    <linearGradient id={thread} x1='0' y1='1' x2='1' y2='0'>
                        <stop stopColor='#29e9e2' stopOpacity='.06' />
                        <stop
                            offset='.48'
                            stopColor='#58f8f5'
                            stopOpacity='.88'
                        />
                        <stop offset='.74' stopColor='#bd7cfa' />
                        <stop
                            offset='1'
                            stopColor='#f94dbb'
                            stopOpacity='.34'
                        />
                    </linearGradient>
                    <clipPath id={clip}>
                        <circle cx='280' cy='280' r='152' />
                    </clipPath>
                </defs>
                <circle cx='280' cy='280' r='277' fill={`url(#${glow})`} />
                <g fill='none' stroke={`url(#${orbit})`}>
                    <circle
                        cx='280'
                        cy='280'
                        r='206'
                        opacity='.24'
                        strokeDasharray='1 10'
                    />
                    <circle cx='280' cy='280' r='183' opacity='.24' />
                    <ellipse
                        cx='280'
                        cy='280'
                        rx='233'
                        ry='69'
                        transform='rotate(-24 280 280)'
                        opacity='.34'
                    />
                    <path
                        d='M280 57v22m0 402v22M57 280h22m402 0h22'
                        opacity='.57'
                    />
                </g>
                <circle cx='280' cy='280' r='152' fill={`url(#${glass})`} />
                <g clipPath={`url(#${clip})`}>
                    <g fill='none' stroke={`url(#${orbit})`} opacity='.42'>
                        <ellipse
                            cx='280'
                            cy='280'
                            rx='150'
                            ry='84'
                            transform='rotate(-24 280 280)'
                        />
                        <ellipse
                            cx='280'
                            cy='280'
                            rx='66'
                            ry='152'
                            transform='rotate(-24 280 280)'
                        />
                        <ellipse
                            cx='280'
                            cy='280'
                            rx='127'
                            ry='152'
                            transform='rotate(-24 280 280)'
                        />
                        <path d='M131 295Q262 215 421 248M145 332Q283 260 432 279M165 366Q296 304 420 314M145 255Q254 177 390 201' />
                    </g>
                    <g
                        fill='none'
                        stroke={`url(#${thread})`}
                        strokeLinecap='round'>
                        <path
                            d='M104 397C221 431 160 265 279 281S368 161 441 176'
                            strokeWidth='3'
                        />
                        <path
                            d='M109 418C220 442 185 282 285 300S385 187 451 190'
                            strokeWidth='1.2'
                        />
                        <path
                            d='M109 373C207 406 163 239 272 259S348 143 439 159'
                            strokeWidth='1.2'
                        />
                    </g>
                    <path
                        d='M163 240Q181 178 246 156'
                        fill='none'
                        stroke='#a7fff9'
                        strokeWidth='4'
                        strokeLinecap='round'
                        opacity='.67'
                    />
                    <circle cx='280' cy='281' r='4' fill='#b9ffff' />
                    <circle cx='336' cy='247' r='2.5' fill='#eea8ff' />
                    <circle cx='220' cy='309' r='2.5' fill='#8efdf4' />
                </g>
                <circle
                    cx='280'
                    cy='280'
                    r='152'
                    fill='none'
                    stroke={`url(#${orbit})`}
                    strokeWidth='1.6'
                />
                <path
                    d='M83 368C123 396 249 367 370 308C456 266 502 219 479 197'
                    fill='none'
                    stroke={`url(#${orbit})`}
                    strokeWidth='1.5'
                    opacity='.72'
                />
                <g fill='#62f8ec'>
                    <path
                        d='M100 176v18m-9-9h18'
                        stroke='#62f8ec'
                        opacity='.67'
                    />
                    <circle cx='116' cy='354' r='3' />
                    <circle cx='428' cy='125' r='2.5' opacity='.77' />
                    <circle cx='178' cy='104' r='1.7' opacity='.63' />
                </g>
                <g fill='#ff71d6'>
                    <path
                        d='M458 351v22m-11-11h22'
                        stroke='#ff71d6'
                        opacity='.71'
                    />
                    <circle cx='465' cy='230' r='3' />
                    <circle cx='379' cy='461' r='2.4' opacity='.72' />
                </g>
            </svg>
        </div>
    );
}
