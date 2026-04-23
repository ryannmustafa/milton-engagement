/* iOS SF-Symbols-style icons (line, 26px viewBox 24×24) */

const wrap = (children, props = {}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
)

export const HomeIcon = (p) => wrap(
  <>
    <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
  </>, p
)

export const HomeFillIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M11.36 4.21a1 1 0 0 1 1.28 0l8 6.5a1 1 0 0 1 .36.77V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-8.52a1 1 0 0 1 .36-.77z" />
  </svg>
)

export const ChatIcon = (p) => wrap(
  <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4 3v-3H6a2 2 0 0 1-2-2z" />, p
)

export const ChatFillIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4 3v-3H6a2 2 0 0 1-2-2z" />
  </svg>
)

export const PlayIcon = (p) => wrap(
  <>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M11 10l4 2-4 2z" fill="currentColor" />
  </>, p
)

export const PlayFillIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M11 10l4 2-4 2z" fill="white" />
  </svg>
)

export const LeafIcon = (p) => wrap(
  <>
    <path d="M5 19c0-7 4-13 14-13 0 10-6 14-13 14a3 3 0 0 1-1-1z" />
    <path d="M6 18c4-4 8-6 12-7" />
  </>, p
)

export const LeafFillIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M5 19c0-7 4-13 14-13 0 10-6 14-13 14a3 3 0 0 1-1-1z" />
  </svg>
)

export const PeopleIcon = (p) => wrap(
  <>
    <circle cx="9" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M3 19c.5-3 3-5 6-5s5.5 2 6 5" />
    <path d="M14 19c0-2 1.5-4 4-4s4 1.5 4 3.5" />
  </>, p
)

export const PeopleFillIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <circle cx="9" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M3 19c.5-3 3-5 6-5s5.5 2 6 5z" />
    <path d="M14 19c0-2 1.5-4 4-4s4 1.5 4 3.5z" />
  </svg>
)

export const HeartIcon = (p) => wrap(
  <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z" />, p
)

export const HeartFillIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z" />
  </svg>
)

export const CommentIcon = (p) => wrap(
  <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4 3v-3H6a2 2 0 0 1-2-2z" />, p
)

export const ShareIcon = (p) => wrap(
  <>
    <path d="M12 4v12" />
    <path d="M8 8l4-4 4 4" />
    <path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" />
  </>, p
)

export const PollIcon = (p) => wrap(
  <>
    <path d="M5 19V11" />
    <path d="M12 19V5" />
    <path d="M19 19v-6" />
  </>, p
)

export const Chevron = (p) => (
  <svg viewBox="0 0 7 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M1 1l5 5-5 5" />
  </svg>
)

export const BackChevron = (p) => (
  <svg viewBox="0 0 12 21" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M11 1L1 10.5 11 20" />
  </svg>
)

export const CheckIcon = (p) => wrap(
  <path d="M5 12l5 5 9-11" />, p
)

export const CalendarIcon = (p) => wrap(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18" />
    <path d="M8 3v4M16 3v4" />
  </>, p
)

export const ClipboardIcon = (p) => wrap(
  <>
    <rect x="6" y="4" width="12" height="17" rx="2" />
    <path d="M9 4v-1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
    <path d="M9 11h6M9 15h4" />
  </>, p
)

export const HandshakeIcon = (p) => wrap(
  <>
    <path d="M3 12l4-4 5 5-4 4z" />
    <path d="M8 13l4-4 4 4-4 4z" />
    <path d="M14 12l4-4 3 3-4 4z" />
  </>, p
)

export const StarIcon = (p) => wrap(
  <path d="M12 3l2.7 5.7 6.3.9-4.5 4.4 1 6.2-5.5-2.9L6.5 20.2l1-6.2L3 9.6l6.3-.9z" />, p
)

export const InboxIcon = (p) => wrap(
  <>
    <path d="M3 13l3-7h12l3 7" />
    <path d="M3 13v6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6h-6a3 3 0 0 1-6 0z" />
  </>, p
)

export const InfoIcon = (p) => wrap(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6M12 8v.01" />
  </>, p
)
