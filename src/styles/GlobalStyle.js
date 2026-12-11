import { createGlobalStyle } from 'styled-components';
import fonts from './fonts';
import variables from './variables';
import TransitionStyles from './TransitionStyles';
import PrismStyles from './PrismStyles';

const GlobalStyle = createGlobalStyle`
  ${fonts};
  ${variables};

  html {
    box-sizing: border-box;
    width: 100%;
    scroll-behavior: smooth;
  }

  *,
  *:before,
  *:after {
    box-sizing: inherit;
  }

  ::selection {
    background-color: var(--navy);
    color: var(--blue);
  }

  /* Provide basic, default focus styles.*/
  :focus {
    outline: 2px dashed var(--purple);
    outline-offset: 3px;
  }

  /*
    Remove default focus styles for mouse users ONLY if
    :focus-visible is supported on this platform.
  */
  :focus:not(:focus-visible) {
    outline: none;
    outline-offset: 0px;
  }

  /*
    Optionally: If :focus-visible is supported on this
    platform, provide enhanced focus styles for keyboard
    focus.
  */
  :focus-visible {
    outline: 2px dashed var(--blue);
    outline-offset: 3px;
  }

  /* Scrollbar Styles */
  html {
    scrollbar-width: thin;
    scrollbar-color: var(--blue) var(--green-tint);
  }
  ::-webkit-scrollbar {
    width: 12px;
  }
  ::-webkit-scrollbar-track {
    background: var(--navy);
  }
  ::-webkit-scrollbar-thumb {
    background-color: var(--dark-slate);
    border: 3px solid var(--navy);
    border-radius: 10px;
  }

  body {
    margin: 0;
    width: 100%;
    min-height: 100%;
    overflow-x: hidden;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    background-color: var(--navy);
    color: var(--slate);
    font-weight: 400;
    font-family: var(--font-mono);
    font-size: var(--fz-xl);
    line-height: 1.6;

    @media (max-width: 480px) {
      font-size: var(--fz-lg);
      background-color: var(--navy);
    }

    &.hidden {
      overflow: hidden;
    }

    &.blur {
      overflow: hidden;

      header {
        background-color: transparent;
      }

      #content > * {
        filter: blur(5px) brightness(0.7);
        transition: var(--transition);
        pointer-events: none;
        user-select: none;
      }
    }
  }

  #root {
    min-height: 100vh;
    display: grid;
    grid-template-rows: 1fr auto;
    grid-template-columns: 100%;
  }

  main {
    margin: 0 auto;
    width: 100%;
    max-width: 1600px;
    min-height: 100vh;
    padding: 200px 150px;

    @media (max-width: 1080px) {
      padding: 200px 100px;
    }
    @media (max-width: 768px) {
      padding: 150px 50px;
    }
    @media (max-width: 480px) {
      padding: 125px 25px;
    }

    &.fillHeight {
      padding: 0 150px;

      @media (max-width: 1080px) {
        padding: 0 100px;
      }
      @media (max-width: 768px) {
        padding: 0 50px;
      }
      @media (max-width: 480px) {
        padding: 0 25px;
      }
    }
  }

  section {
    margin: 0 auto;
    padding: 100px 0;
    scroll-margin-top: 85px;
    max-width: 1000px;

    @media (max-width: 768px) {
      padding: 80px 0;
    }

    @media (max-width: 480px) {
      padding: 60px 0;
    }
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0 0 10px 0;
    font-weight: 500;
    color: var(--white);
    line-height: 1.1;
  }

  .big-heading {
    margin: 0;
    font-size: clamp(40px, 8vw, 80px);
  }

  .medium-heading {
    margin: 0;
    font-size: clamp(40px, 8vw, 60px);
  }

  .numbered-heading {
    display: flex;
    align-items: center;
    position: relative;
    margin: 10px 0 40px;
    width: 100%;
    font-size: clamp(26px, 5vw, var(--fz-heading));
    white-space: nowrap;

    &:before {
      position: relative;
      bottom: 4px;
      margin-right: 10px;
      color: var(--blue);
      font-family: var(--font-mono);
      font-size: clamp(var(--fz-md), 3vw, var(--fz-xl));
      font-weight: 400;

      @media (max-width: 480px) {
        margin-bottom: -3px;
        margin-right: 5px;
      }
    }

    &:after {
      content: '';
      display: block;
      position: relative;
      top: 15px;
      width: 160px;
      height: 3px;
      margin-left: -160px;
      background-color: var(--blue);

      @media (max-width: 1080px) {
        width: 200px;
      }
      @media (max-width: 768px) {
        width: 100%;
      }
      @media (max-width: 600px) {
        margin-left: 10px;
      }
    }
  }

  img,
  svg,
  .gatsby-image-wrapper {
    width: 100%;
    max-width: 100%;
    vertical-align: middle;
  }

  img[alt=""],
  img:not([alt]) {
    filter: blur(5px);
  }

  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
    vertical-align: middle;

    &.feather {
      fill: none;
    }
  }

  a {
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);

    &:hover,
    &:focus {
      color: var(--white); // Navigatiis linkebis Shida Feri
    }

    &.inline-link {
      ${({ theme }) => theme.mixins.inlineLink};
    }
  }

  button {
    cursor: pointer;
    border: 0;
    border-radius: 0;
  }

  input, textarea {
    border-radius: 0;
    outline: 0;

    &:focus {
      outline: 0;
    }
    &:focus,
    &:active {
      &::placeholder {
        opacity: 0.5;
      }
    }
  }

  p {
    margin: 0 0 15px 0;

    &:last-child,
    &:last-of-type {
      margin: 0;
    }

    & > a {
      ${({ theme }) => theme.mixins.inlineLink};
    }

    & > code {
      background-color: var(--light-navy);
      color: var(--white);
      font-size: var(--fz-sm);
      border-radius: var(--border-radius);
      padding: 0.3em 0.5em;
    }
  }

  ul {
    &.fancy-list {
      padding: 0;
      margin: 0;
      list-style: none;
      font-size: var(--fz-lg);
      li {
        position: relative;
        padding-left: 30px;
        margin-bottom: 10px;
        &:before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--pink);
        }
      }
    }
  }

  blockquote {
    border-left-color: var(--blue);
    border-left-style: solid;
    border-left-width: 1px;
    margin-left: 0px;
    margin-right: 0px;
    padding-left: 1.5rem;

    p {
      font-style: italic;
      font-size: 24px;
    }
  }

  hr {
    background-color: var(--lightest-navy);
    height: 1px;
    border-width: 0px;
    border-style: initial;
    border-color: initial;
    border-image: initial;
    margin: 1rem;
  }

  code {
    font-family: var(--font-mono);
    font-size: var(--fz-md);
  }

  .skip-to-content {
    ${({ theme }) => theme.mixins.button};
    position: absolute;
    top: auto;
    left: -999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
    z-index: -99;

    &:hover,
    &:focus {
      background-color: var(--blue);
      color: var(--navy);
      top: 0;
      left: 0;
      width: auto;
      height: auto;
      overflow: auto;
      z-index: 99;
      box-shadow: none;
      transform: none;
    }
  }

  #logo {
    color: var(--blue);
  }

  .overline {
    color: var(--yellow);
    font-family: var(--font-mono);
    font-size: var(--fz-md);
    font-weight: 400;
  }

  .subtitle {
    color: var(--yellow);
    margin: 0 0 20px 0;
    font-size: var(--fz-md);
    font-family: var(--font-mono);
    font-weight: 400;
    line-height: 1.5;
    @media (max-width: 1080px) {
      font-size: var(--fz-sm);
    }
    @media (max-width: 768px) {
      font-size: var(--fz-xs);
    }

    a {
      ${({ theme }) => theme.mixins.inlineLink};
      line-height: 1.5;
    }
  }

  .breadcrumb {
    display: flex;
    align-items: center;
    margin-bottom: 50px;
    color: var(--blue);

    .arrow {
      display: block;
      margin-right: 10px;
      padding-top: 4px;
    }

    a {
      ${({ theme }) => theme.mixins.inlineLink};
      font-family: var(--font-mono);
      font-size: var(--fz-sm);
      font-weight: 600;
      line-height: 1.5;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
  }

  .gatsby-image-outer-wrapper {
    height: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }


  /* Subtle interaction layer — preserve the original visual identity. */
  #home h1 {
    text-wrap: balance;
  }
  #home .highlight {
    transition: background .3s ease, box-shadow .3s ease, color .3s ease;
  }
  #projects .project-image {
    border-radius: 12px;
    overflow: hidden;
    isolation: isolate;
  }
  #projects .project-image a {
    display: block;
    overflow: hidden;
    border-radius: inherit;
  }
  #projects .project-image .img {
    transition: transform .65s cubic-bezier(.2,.75,.25,1), filter .4s ease;
  }
  #projects .project-description {
    border: 1px solid rgba(128, 128, 128, .15);
    border-radius: 10px;
    transition: transform .35s ease, box-shadow .35s ease;
  }
  #projects .project-title a {
    transition: color .25s ease;
  }
  header nav a {
    transition: color .25s ease, transform .25s ease;
  }
  #about .wrapper .img {
    transition: transform .45s cubic-bezier(.2,.75,.25,1);
  }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    #projects .project-image:hover .img,
    #projects .project-image:focus-within .img {
      transform: scale(1.045);
    }
    #projects .project-description:hover {
      transform: translateY(-4px);
      box-shadow: 0 16px 38px rgba(0,0,0,.18);
    }
    #projects .project-title a:hover {
      color: var(--blue);
    }
    #projects .project-links a:hover {
      transform: translateY(-3px);
    }
    header nav a:hover {
      transform: translateY(-2px);
    }
    #about .wrapper:hover .img {
      transform: translate(-3px,-3px);
    }
    #contact a:hover {
      transform: translateY(-3px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    #home *, #projects *, #about *, #contact *, header nav * {
      transition: none !important;
      animation: none !important;
    }
  }


  /* Editorial refinement: original navy, cyan, logo and imagery. */
  body {
    background-image: radial-gradient(ellipse at 85% 12%, rgba(87,203,255,.085), transparent 38%),
      radial-gradient(ellipse at 10% 55%, rgba(87,203,255,.045), transparent 45%);
  }
  main.fillHeight { max-width: 1680px; }
  #home {
    isolation: isolate;
    align-items: flex-start;
    text-align: left;
    max-width: 1200px;
    padding-left: clamp(12px,4vw,70px);
    padding-right: clamp(12px,4vw,70px);
  }
  #home::before {
    content: '';
    position: absolute; inset: 12% 0 8%; z-index: -2; pointer-events: none;
    background: radial-gradient(circle at var(--mx,78%) var(--my,40%), rgba(87,203,255,.15), transparent 43%);
  }
  #home .hero-orbit {
    position: absolute; z-index: -1; pointer-events: none;
    width: min(52vw,520px); aspect-ratio: 1; right: 2%; top: 50%;
    transform: translateY(-50%); border: 1px solid rgba(87,203,255,.22); border-radius: 50%;
    box-shadow: inset 0 0 65px rgba(87,203,255,.035), 0 0 70px rgba(87,203,255,.035);
  }
  #home .hero-orbit::before, #home .hero-orbit::after {
    content: ''; position: absolute; border: 1px solid rgba(87,203,255,.13); border-radius: 50%;
    inset: 12%;
  }
  #home .hero-orbit::after { inset: -10%; border-style: dashed; }
  #home .hero-index, #home .hero-bottom {
    color: var(--blue); font-family: var(--font-mono); font-size: 11px; letter-spacing: .15em;
  }
  #home .hero-index { margin-bottom: 30px; }
  #home .hero-bottom { position: absolute; bottom: 35px; opacity: .7; }
  #home h1 {
    font-size: clamp(46px,7.2vw,110px); line-height: .96; max-width: 10ch;
    letter-spacing: -.055em; text-transform: none; text-shadow: none; overflow-wrap: normal;
  }
  #home .highlight {
    border: 0; padding: 0; margin: 0 0 8px; border-radius: 0;
    box-shadow: none; font-size: clamp(19px,2.7vw,34px); text-transform: none;
    letter-spacing: -.025em; color: var(--blue);
  }
  #home .highlight::before { display: none; }
  #home .highlight:hover { background: transparent; color: var(--white); box-shadow: none; }
  #home button {
    background: var(--blue); color: var(--dark-navy); border: 1px solid var(--blue);
    padding: 15px 25px; border-radius: 6px; font-size: 13px; letter-spacing: .04em;
  }
  #home .hero-contact { margin-top: 20px; font-size: 14px; color: var(--lightest-slate); }
  #home .hero-contact span { color: var(--blue); margin-left: 6px; }
  header {
    background: rgba(10,25,47,.76) !important;
    backdrop-filter: blur(18px) saturate(130%) !important;
    border-bottom: 1px solid rgba(87,203,255,.09);
  }
  header nav ol a { font-size: 14px; }
  header nav ol a::after {
    content: ''; position: absolute; left: 10px; right: 10px; bottom: 4px; height: 1px;
    background: var(--blue); transform: scaleX(0); transform-origin: left; transition: transform .3s ease;
  }
  header nav ol a:hover::after, header nav ol a.active::after { transform: scaleX(1); }
  #projects { max-width: 1200px; }
  #projects > h2 { text-align: left; font-size: clamp(36px,5vw,62px); letter-spacing: -.045em; }
  #projects > h2::before { left: 0; transform: none; width: 65px; bottom: -12px; }
  #projects .project-image { border: 1px solid rgba(87,203,255,.19); border-radius: 16px; }
  #projects .project-title { font-size: clamp(26px,3vw,40px); letter-spacing: -.035em; }
  #projects .project-description { background: rgba(17,34,64,.93); backdrop-filter: blur(12px); padding: 26px; }
  #projects .project-tech-list li { border: 1px solid rgba(87,203,255,.18); padding: 5px 10px; border-radius: 20px; }
  #about { max-width: 1100px; }
  #about .inner { align-items: center; }
  #about .skills-list li { border-bottom: 1px solid rgba(87,203,255,.15); padding-bottom: 10px; }
  #contact { min-height: auto; padding: 100px 0; scroll-margin-top: 85px; }
  #contact > div {
    max-width: 760px; padding: clamp(24px,5vw,55px);
    border: 1px solid rgba(87,203,255,.22); border-radius: 20px;
    background: linear-gradient(145deg,rgba(17,34,64,.95),rgba(10,25,47,.9));
  }
  #contact h2 { font-size: clamp(32px,5vw,52px); color: var(--white); letter-spacing: -.04em; margin-bottom: 28px; }
  #contact input, #contact textarea { border: 1px solid rgba(87,203,255,.22); color: var(--white); padding: 16px; }
  #contact input:focus, #contact textarea:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(87,203,255,.1); }
  #contact button { background: var(--blue); color: var(--dark-navy); }
  #contact span { font-size: clamp(12px,2vw,16px); overflow-wrap: anywhere; color: var(--lightest-slate); }
  @media (max-width: 768px) {
    #home { padding-left: 0; padding-right: 0; }
    #home h1 { font-size: clamp(34px,8.5vw,64px); }
    #home .hero-orbit { width: 75vw; right: -25%; opacity: .6; }
    #projects .project-description { padding: 16px 0; background: transparent; border: 0; backdrop-filter: none; }
    #projects .project-content { padding: 22px 10px; }
    #contact { padding: 65px 0; }
  }

  ${TransitionStyles};

  ${PrismStyles};
`;

export default GlobalStyle;
