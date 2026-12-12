import { useEffect, useState } from 'react';
import { DiscordSDK } from '@discord/embedded-app-sdk';

const DISCORD_CLIENT_ID = '1581331833818190036';

const sections = [
  ['overview', 'Overview', '⌂'],
  ['moderation', 'Moderation', '◈'],
  ['members', 'Members', '♙'],
  ['logs', 'Audit log', '▤'],
  ['settings', 'Settings', '⚙'],
];

function Card({ title, value, note }) {
  return <article className="glass metric"><span>{title}</span><strong>{value}</strong><small>{note}</small></article>;
}

export default function App() {
  const [active, setActive] = useState('overview');
  const [discordStatus, setDiscordStatus] = useState('checking');

  useEffect(() => {
    // Discord adds frame_id when it opens an Activity. Keep normal browser preview usable.
    if (!new URLSearchParams(window.location.search).has('frame_id')) {
      setDiscordStatus('browser');
      return;
    }

    let mounted = true;
    const discordSdk = new DiscordSDK(DISCORD_CLIENT_ID);

    discordSdk.ready()
      .then(() => {
        if (mounted) setDiscordStatus('connected');
      })
      .catch((error) => {
        console.error('Discord Embedded App SDK failed:', error);
        if (mounted) setDiscordStatus('error');
      });

    return () => { mounted = false; };
  }, []);
  const current = sections.find(([id]) => id === active);
  return <main className="shell">
    <header className="topbar"><div className="brand"><span className="mark">◈</span><div><b>MODERATION</b><small>CONTROL CENTER</small></div></div><span className="server">{discordStatus === 'connected' ? '● Discord connected' : discordStatus === 'checking' ? '● Connecting…' : discordStatus === 'error' ? '● Connection error' : '● Open inside Discord'}</span></header>
    <div className="layout">
      <nav className="glass sidebar"><div className="server-name"><b>Discord server</b><small>Community workspace</small></div><label>WORKSPACE</label>{sections.map(([id,name,icon])=><button key={id} className={active===id?'active':''} onClick={()=>setActive(id)}><span>{icon}</span>{name}</button>)}</nav>
      <section className="content"><div className="heading"><div><small>CONTROL CENTER / {current[1].toUpperCase()}</small><h1>{current[1]}</h1><p>Manage your community from one place.</p></div></div>
      {active==='overview' ? <><div className="metrics"><Card title="Members" value="—" note="Waiting for bot connection"/><Card title="Warnings" value="—" note="No server data connected"/><Card title="Actions today" value="—" note="No server data connected"/></div><div className="panels"><article className="glass panel"><small>PROTECTION</small><h2>Auto moderation</h2><p>Moderation controls will become available after connecting the Discord bot.</p><div className="row">Auto moderation <span className="tag">NOT CONNECTED</span></div><div className="row">Anti-spam <span className="tag">NOT CONNECTED</span></div></article><article className="glass panel"><small>RECENT ACTIVITY</small><h2>Nothing to report</h2><p>The audit log will appear here after connecting the bot.</p></article></div></> : <article className="glass panel"><small>CONTROL CENTER</small><h2>{current[1]}</h2><p>This section will be connected to the Discord bot in the next development stage.</p></article>}
      </section>
    </div><footer>DISCORD LG · EARLY DEVELOPMENT BUILD</footer>
  </main>;
}
