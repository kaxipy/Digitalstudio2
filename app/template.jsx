// A template re-mounts on every navigation, so the page-enter animation replays.
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}
