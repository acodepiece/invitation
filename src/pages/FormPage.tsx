import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ChevronRight, Check, Users, MapPin, Calendar, Hotel, BookOpen, Shirt, PlaneTakeoff, ArrowLeft, Send, Sun, Moon, Sparkles } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import type { EventConfig, HotelConfig, StoryConfig, VenueConfig } from '../weddingConfig';

// ─── Admin Panel Design System (Light & Dark) ───────────────────────────────

const adminStyles = `
  .theme-light {
    --bg-main: #f8fafc;
    --bg-card: #ffffff;
    --bg-header: rgba(255, 255, 255, 0.95);
    --border-main: #e2e8f0;
    --border-light: #f1f5f9;
    --text-main: #1e293b;
    --text-muted: #64748b;
    --text-light: #94a3b8;
    
    --accent-main: #6366f1;
    --accent-hover: #4f46e5;
    --accent-bg: #e0e7ff;
    --accent-text: #4f46e5;
    --accent-subtle: #f5f3ff;
    
    --success-bg: #d1fae5;
    --success-text: #059669;
    
    --btn-hover: #f1f5f9;
    --shadow-card: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
    --shadow-main: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  }

  .theme-dark {
    --bg-main: #0a0907;
    --bg-card: #161410;
    --bg-header: rgba(10, 9, 7, 0.95);
    --border-main: rgba(215, 181, 56, 0.18);
    --border-light: rgba(215, 181, 56, 0.08);
    --text-main: #F7E7CE;
    --text-muted: rgba(247, 231, 206, 0.65);
    --text-light: rgba(247, 231, 206, 0.4);
    
    --accent-main: #D7B538;
    --accent-hover: #C5A059;
    --accent-bg: rgba(215, 181, 56, 0.15);
    --accent-text: #D7B538;
    --accent-subtle: rgba(215, 181, 56, 0.04);
    
    --success-bg: rgba(16, 185, 129, 0.2);
    --success-text: #34d399;
    
    --btn-hover: rgba(215, 181, 56, 0.08);
    --shadow-card: 0 4px 20px -2px rgba(0,0,0,0.4);
    --shadow-main: 0 0 24px rgba(215,181,56,0.15);
  }

  body {
    background-color: var(--bg-main);
    color: var(--text-main);
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .a-bg-main { background-color: var(--bg-main); }
  .a-bg-card { background-color: var(--bg-card); box-shadow: var(--shadow-card); }
  .a-bg-header { background-color: var(--bg-header); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-light); }
  
  .a-text-main { color: var(--text-main); }
  .a-text-muted { color: var(--text-muted); }
  .a-text-light { color: var(--text-light); }
  
  .a-border-main { border-color: var(--border-main); }
  .a-border-light { border-color: var(--border-light); }
  
  .a-icon-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    color: var(--text-muted);
    background: transparent;
    transition: all 0.2s;
  }
  .a-icon-btn:hover {
    background: var(--btn-hover);
    color: var(--text-main);
  }

  /* Form Elements */
  .a-input, .a-textarea {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid var(--border-main);
    border-radius: 8px;
    font-size: 14px;
    color: var(--text-main);
    background: var(--bg-card);
    outline: none;
    transition: all 0.2s ease;
    font-family: 'Inter', sans-serif;
  }
  .a-textarea {
    resize: none;
    line-height: 1.6;
  }
  .a-input:focus, .a-textarea:focus {
    border-color: var(--accent-main);
    box-shadow: 0 0 0 3px var(--accent-bg);
  }
  .a-input::placeholder, .a-textarea::placeholder {
    color: var(--text-light);
  }

  /* Sidebar Nav */
  .a-nav-wrap {
    background: var(--bg-card);
    border: 1px solid var(--border-light);
    box-shadow: var(--shadow-card);
  }
  .a-nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 14px 16px;
    text-align: left;
    transition: all 0.2s;
    border-bottom: 1px solid var(--border-light);
  }
  .a-nav-item:last-child {
    border-bottom: none;
  }
  .a-nav-item:hover {
    background: var(--btn-hover);
  }
  .a-nav-item.active {
    background: var(--accent-subtle);
    border-left: 3px solid var(--accent-main);
  }
  .a-nav-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s;
    background: var(--bg-main);
    color: var(--text-light);
  }
  .a-nav-item.active .a-nav-icon {
    background: var(--accent-bg);
    color: var(--accent-text);
  }
  .a-nav-item.done .a-nav-icon {
    background: var(--success-bg);
    color: var(--success-text);
  }

  /* Buttons */
  .a-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 24px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    transition: all 0.2s;
    cursor: pointer;
  }
  .a-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .a-btn-outline {
    width: 100%;
    padding: 14px;
    border: 2px dashed var(--border-main);
    color: var(--text-muted);
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    background: transparent;
  }
  .a-btn-outline:hover {
    border-color: var(--accent-main);
    background: var(--accent-subtle);
    color: var(--accent-text);
  }
  
  .a-btn-prev {
    color: var(--text-muted);
    background: transparent;
  }
  .a-btn-prev:hover:not(:disabled) {
    background: var(--btn-hover);
    color: var(--text-main);
  }

  .a-btn-primary {
    background: var(--accent-main);
    color: #fff;
    box-shadow: var(--shadow-main);
  }
  .theme-dark .a-btn-primary {
    color: #1A0B0C;
    font-weight: 700;
  }
  .a-btn-primary:hover:not(:disabled) {
    background: var(--accent-hover);
    transform: translateY(-1px);
    box-shadow: var(--shadow-main);
  }
`;

function StyleTag() {
  return <style dangerouslySetInnerHTML={{ __html: adminStyles }} />;
}

// ─── Primitives ───────────────────────────────────────────────────────────────

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold a-text-muted uppercase tracking-wider mb-1.5 flex items-center gap-1.5 transition-colors">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs a-text-light mt-1.5 transition-colors">{hint}</p>}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = 'text' }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string; }) {
  return <input className="a-input" type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />;
}

function Textarea({ value, onChange, rows = 3, placeholder }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string; }) {
  return <textarea className="a-textarea" rows={rows} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />;
}

function CardBlock({ title, children, onRemove }: { title: string; children: React.ReactNode; onRemove?: () => void }) {
  return (
    <div className="a-bg-card border a-border-main rounded-xl p-5 mb-5 transition-colors">
      <div className="flex items-center justify-between mb-5">
        <span className="text-sm font-semibold a-text-main transition-colors">{title}</span>
        {onRemove && (
          <button
            onClick={onRemove}
            className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 px-2 py-1.5 rounded-lg transition-all"
          >
            <Trash2 size={13} />
            Remove
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="a-btn-outline flex items-center justify-center gap-2 mb-4 transition-all whitespace-nowrap">
      <Plus size={15} />
      {label}
    </button>
  );
}

// ─── Step Panels ─────────────────────────────────────────────────────────────

function CoupleStep() {
  const { config, setConfig } = useWedding();
  const set = (key: keyof typeof config) => (val: string) =>
    setConfig((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
      <Field label="Groom's Full Name" hint="First and Last Name">
        <Input value={config.groom} onChange={set('groom')} placeholder="e.g. Rajesh Kumar" />
      </Field>
      <Field label="Bride's Full Name" hint="First and Last Name">
        <Input value={config.bride} onChange={set('bride')} placeholder="e.g. Priya Sharma" />
      </Field>
      <Field label="Wedding Date">
        <Input value={config.date} onChange={set('date')} type="date" />
      </Field>
      <Field label="Ceremony Time" hint="24-hour format (e.g. 16:00:00)">
        <Input value={config.ceremonyTime} onChange={set('ceremonyTime')} placeholder="16:00:00" />
      </Field>
      <Field label="City">
        <Input value={config.city} onChange={set('city')} placeholder="e.g. Mahabalipuram" />
      </Field>
      <Field label="State">
        <Input value={config.state} onChange={set('state')} placeholder="e.g. Tamil Nadu" />
      </Field>
    </div>
  );
}

function VenuesStep() {
  const { config, setConfig } = useWedding();

  const update = (index: number, field: keyof VenueConfig, value: string) => {
    setConfig((prev) => {
      const venues = prev.venues.map((v, i) => (i === index ? { ...v, [field]: value } : v));
      return { ...prev, venues };
    });
  };

  const addVenue = () => {
    setConfig((prev) => ({
      ...prev,
      venues: [...prev.venues, { label: '', name: '', location: '', note: '' }],
    }));
  };

  const removeVenue = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      venues: prev.venues.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      {config.venues.map((venue, i) => (
        <CardBlock key={i} title={`Venue ${i + 1}`} onRemove={config.venues.length > 1 ? () => removeVenue(i) : undefined}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
            <Field label="Event Label" hint="e.g. Muhurtham, Reception">
              <Input value={venue.label} onChange={(v) => update(i, 'label', v)} placeholder="Muhurtham" />
            </Field>
            <Field label="Venue Name">
              <Input value={venue.name} onChange={(v) => update(i, 'name', v)} placeholder="Grand Palace Hall" />
            </Field>
          </div>
          <Field label="Full Address / Location">
            <Input value={venue.location} onChange={(v) => update(i, 'location', v)} placeholder="123 Main Street, City" />
          </Field>
          <Field label="Additional Notes">
            <Textarea value={venue.note} onChange={(v) => update(i, 'note', v)} rows={2} placeholder="Parking details, access info..." />
          </Field>
        </CardBlock>
      ))}
      <AddButton onClick={addVenue} label="Add Another Venue" />
    </div>
  );
}

function ProgrammeStep() {
  const { config, setConfig } = useWedding();

  const update = (index: number, field: keyof EventConfig, value: string) => {
    setConfig((prev) => {
      const timeline = prev.timeline.map((e, i) => (i === index ? { ...e, [field]: value } : e));
      return { ...prev, timeline };
    });
  };

  const addEvent = () => {
    setConfig((prev) => ({
      ...prev,
      timeline: [...prev.timeline, { time: '', title: '', subtitle: '' }],
    }));
  };

  const removeEvent = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      timeline: prev.timeline.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      {config.timeline.map((event, i) => (
        <CardBlock key={i} title={`Event ${i + 1}`} onRemove={config.timeline.length > 1 ? () => removeEvent(i) : undefined}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5">
            <Field label="Time">
              <Input value={event.time} onChange={(v) => update(i, 'time', v)} placeholder="4:00 PM" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Event Title">
                <Input value={event.title} onChange={(v) => update(i, 'title', v)} placeholder="Wedding Ceremony" />
              </Field>
            </div>
          </div>
          <Field label="Subtitle / Description">
            <Input value={event.subtitle} onChange={(v) => update(i, 'subtitle', v)} placeholder="Brief description of the event" />
          </Field>
        </CardBlock>
      ))}
      <AddButton onClick={addEvent} label="Add Another Event" />
    </div>
  );
}

function StayStep() {
  const { config, setConfig } = useWedding();

  const update = (index: number, field: keyof HotelConfig, value: string) => {
    setConfig((prev) => {
      const hotels = prev.hotels.map((h, i) => (i === index ? { ...h, [field]: value } : h));
      return { ...prev, hotels };
    });
  };

  const addHotel = () => {
    setConfig((prev) => ({
      ...prev,
      hotels: [...prev.hotels, { name: '', location: '', tag: '', note: '' }],
    }));
  };

  const removeHotel = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      hotels: prev.hotels.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      {config.hotels.map((hotel, i) => (
        <CardBlock key={i} title={`Hotel ${i + 1}`} onRemove={config.hotels.length > 1 ? () => removeHotel(i) : undefined}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
            <Field label="Hotel Name">
              <Input value={hotel.name} onChange={(v) => update(i, 'name', v)} placeholder="e.g. The Leela Palace" />
            </Field>
            <Field label="Tag / Category" hint='e.g. "Venue Hotel"'>
              <Input value={hotel.tag} onChange={(v) => update(i, 'tag', v)} placeholder="Official Venue Hotel" />
            </Field>
          </div>
          <Field label="Location / Address">
            <Input value={hotel.location} onChange={(v) => update(i, 'location', v)} placeholder="City, Area" />
          </Field>
          <Field label="Notes for Guests">
            <Textarea value={hotel.note} onChange={(v) => update(i, 'note', v)} rows={2} placeholder="Booking instructions, special rates..." />
          </Field>
        </CardBlock>
      ))}
      <AddButton onClick={addHotel} label="Add Another Hotel" />
    </div>
  );
}

function OurStoryStep() {
  const { config, setConfig } = useWedding();

  const update = (index: number, field: keyof StoryConfig, value: string) => {
    setConfig((prev) => {
      const loveStory = prev.loveStory.map((s, i) => (i === index ? { ...s, [field]: value } : s));
      return { ...prev, loveStory };
    });
  };

  const addStory = () => {
    setConfig((prev) => ({
      ...prev,
      loveStory: [...prev.loveStory, { year: '', title: '', description: '' }],
    }));
  };

  const removeStory = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      loveStory: prev.loveStory.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      {config.loveStory.map((story, i) => (
        <CardBlock key={i} title={`Chapter ${i + 1}`} onRemove={config.loveStory.length > 1 ? () => removeStory(i) : undefined}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5">
            <Field label="Year">
              <Input value={story.year} onChange={(v) => update(i, 'year', v)} placeholder="2019" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Chapter Title">
                <Input value={story.title} onChange={(v) => update(i, 'title', v)} placeholder="How We Met" />
              </Field>
            </div>
          </div>
          <Field label="Story Description">
            <Textarea value={story.description} onChange={(v) => update(i, 'description', v)} rows={3} placeholder="Share this chapter of your love story..." />
          </Field>
        </CardBlock>
      ))}
      <AddButton onClick={addStory} label="Add Another Chapter" />
    </div>
  );
}

function DressCodeStep() {
  const { config, setConfig } = useWedding();

  return (
    <div>
      <div className="p-4 mb-5 rounded-xl a-bg-card border a-border-main a-text-muted text-sm flex items-start gap-3 transition-colors">
        <span className="text-xl leading-none">💡</span>
        <p><strong>Tip:</strong> Enter each clothing item or style suggestion on a new line to render them as a list.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
          <Field label="Ladies' Dress Code">
            <Textarea
              value={config.dresscode.ladies.join('\n')}
              onChange={(v) =>
                setConfig((prev) => ({
                  ...prev,
                  dresscode: { ...prev.dresscode, ladies: v.split('\n') },
                }))
              }
              rows={5}
              placeholder={'Kanjeevaram saree\nTraditional jewellery\nSilk blouse'}
            />
          </Field>
          <Field label="Gents' Dress Code">
            <Textarea
              value={config.dresscode.gents.join('\n')}
              onChange={(v) =>
                setConfig((prev) => ({
                  ...prev,
                  dresscode: { ...prev.dresscode, gents: v.split('\n') },
                }))
              }
              rows={5}
              placeholder={'Veshti with silk shirt\nSherwani\nBlazer'}
            />
          </Field>
      </div>
      <Field label="Colour Palette" hint="Comma-separated colour names shown as swatches">
        <Input
          value={config.dresscode.colors.join(', ')}
          onChange={(v) =>
            setConfig((prev) => ({
              ...prev,
              dresscode: {
                ...prev.dresscode,
                colors: v.split(',').map((c) => c.trim()).filter(Boolean),
              },
            }))
          }
          placeholder="Deep Ruby, Marigold, Emerald Green"
        />
      </Field>
      <Field label="Palette Note (optional)">
        <Textarea
          value={config.dresscode.paletteNote}
          onChange={(v) =>
            setConfig((prev) => ({
              ...prev,
              dresscode: { ...prev.dresscode, paletteNote: v },
            }))
          }
          rows={2}
          placeholder="Please avoid all-white or all-black outfits..."
        />
      </Field>
    </div>
  );
}

function TravelStep() {
  const { config, setConfig } = useWedding();
  const setAirport =
    (key: keyof typeof config.airport) => (val: string) =>
      setConfig((prev) => ({ ...prev, airport: { ...prev.airport, [key]: val } }));

  return (
    <div>
      <div className="mb-8">
        <h3 className="text-sm font-semibold a-text-main mb-1 flex items-center gap-2 transition-colors">
          <PlaneTakeoff size={16} className="opacity-70" />
          Nearest Airport
        </h3>
        <p className="text-xs a-text-muted mb-4 transition-colors">Help guests know how to reach the venue.</p>
        <div className="a-bg-card border a-border-main rounded-xl p-5 transition-colors">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
            <Field label="Airport Code">
              <Input value={config.airport.code} onChange={setAirport('code')} placeholder="MAA" />
            </Field>
            <Field label="Airport Name">
              <Input value={config.airport.name} onChange={setAirport('name')} placeholder="Chennai International Airport" />
            </Field>
          </div>
          <Field label="Distance Note" hint="How far and how long to travel from airport to venue">
            <Input
              value={config.airport.distanceNote}
              onChange={setAirport('distanceNote')}
              placeholder="Approx. 1 hour via East Coast Road"
            />
          </Field>
          <Field label="Shuttle / Transfer Information">
            <Textarea value={config.airport.shuttleNote} onChange={setAirport('shuttleNote')} rows={3} placeholder="Shuttle service available from airport. Contact +91..." />
          </Field>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold a-text-main mb-1 transition-colors">Footer Tagline</h3>
        <p className="text-xs a-text-muted mb-4 transition-colors">A short message shown at the bottom of your invitation.</p>
        <div className="a-bg-card border a-border-main rounded-xl p-5 transition-colors">
          <Field label="Custom Link (Slug)" hint="This will be your unique invitation URL">
            <div className="flex items-center overflow-hidden rounded-lg border a-border-main focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
              <span className="px-3 py-2.5 bg-slate-100 dark:bg-[#1A0B0C] border-r a-border-main text-sm a-text-muted font-medium whitespace-nowrap">
                yourwebsite.com/
              </span>
              <input
                type="text"
                className="flex-1 px-3 py-2.5 text-sm a-text-main bg-transparent outline-none font-medium"
                value={config.footer.slug || ''}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, footer: { ...prev.footer, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') } }))
                }
                placeholder="siddharth-anjali"
              />
            </div>
          </Field>
          
          <Field label="Tagline">
            <Input
              value={config.footer.tagline}
              onChange={(v) =>
                setConfig((prev) => ({ ...prev, footer: { ...prev.footer, tagline: v } }))
              }
              placeholder="Made with love, for our loved ones..."
            />
          </Field>
        </div>
      </div>
    </div>
  );
}

// ─── Step Config ─────────────────────────────────────────────────────────────

const STEPS = [
  { label: 'The Couple', description: 'Names, date & location', icon: Users, component: <CoupleStep /> },
  { label: 'Venues', description: 'Ceremony & reception locations', icon: MapPin, component: <VenuesStep /> },
  { label: 'Programme', description: 'Wedding day timeline', icon: Calendar, component: <ProgrammeStep /> },
  { label: 'Accommodation', description: 'Hotels for guests', icon: Hotel, component: <StayStep /> },
  { label: 'Our Story', description: 'Your love story chapters', icon: BookOpen, component: <OurStoryStep /> },
  { label: 'Dress Code', description: 'Attire & colour palette', icon: Shirt, component: <DressCodeStep /> },
  { label: 'Settings', description: 'Links & closing message', icon: PlaneTakeoff, component: <TravelStep /> },
];

// ─── Main Form Layout ─────────────────────────────────────────────────────────

export default function FormPage() {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate();
  const directionRef = useRef(1);

  const goTo = (next: number) => {
    directionRef.current = next > step ? 1 : -1;
    setStep(next);
  };

  const handleSeal = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => navigate('/'), 1200);
    }, 1400);
  };

  const direction = directionRef.current;

  return (
    <div className={`min-h-screen a-bg-main a-text-main flex flex-col font-sans transition-colors duration-300 ${isDark ? 'theme-dark' : 'theme-light'}`}>
      <StyleTag />

      {/* ── TOP HEADER ── */}
      <header className="a-bg-header sticky top-0 z-30 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => window.history.back()} className="a-icon-btn">
              <ArrowLeft size={18} />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent-main)' }} />
              <span className="text-sm font-bold tracking-wide uppercase a-text-main">Invitation Setup</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-xs a-text-muted px-4 py-1.5 rounded-full border a-border-light font-medium transition-colors">
              Step {step + 1} of {STEPS.length}
            </div>

            {/* 3D Template Preview Button */}
            <button
              onClick={() => navigate('/3d-preview')}
              className="a-icon-btn group"
              title="Preview 3D Wedding Invitation"
            >
              <Sparkles size={18} className="text-yellow-500 group-hover:scale-110 transition-transform" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="a-icon-btn"
              title={isDark ? "Switch to Light Mode" : "Switch to Invitation Theme"}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="h-0.5" style={{ background: 'var(--border-light)' }}>
          <motion.div
            className="h-full rounded-r-full"
            style={{ background: 'var(--accent-main)' }}
            animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>
      </header>

      <div className="flex flex-1 max-w-6xl mx-auto w-full px-4 py-8 gap-8">

        {/* ── SIDEBAR STEPS ── */}
        <aside className="hidden md:flex flex-col w-64 flex-shrink-0">
          <div className="a-nav-wrap rounded-2xl overflow-hidden sticky top-28 transition-colors">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < step;
              const active = i === step;
              return (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`a-nav-item ${active ? 'active' : ''} ${done && !active ? 'done' : ''}`}
                >
                  <div className="a-nav-icon">
                    {done ? <Check size={16} /> : <Icon size={16} />}
                  </div>
                  <div className="min-w-0">
                    <div className={`text-xs font-bold tracking-wide uppercase truncate transition-colors ${active ? 'a-text-accent' : done ? 'a-text-muted' : 'a-text-main'}`}>
                      {s.label}
                    </div>
                    <div className="text-xs a-text-light truncate transition-colors mt-0.5">{s.description}</div>
                  </div>
                  {active && <ChevronRight size={14} className="ml-auto flex-shrink-0 opacity-50" style={{ color: 'var(--accent-main)' }} />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 min-w-0 pb-16">

          {/* Mobile stepper */}
          <div className="flex md:hidden gap-2 mb-6 overflow-x-auto pb-2 -mx-4 px-4 mask-fade-edges">
            {STEPS.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wide transition-all border"
                  style={{
                    background: active ? 'var(--accent-main)' : done ? 'var(--success-bg)' : 'transparent',
                    color: active ? (isDark ? '#1A0B0C' : '#fff') : done ? 'var(--success-text)' : 'var(--text-muted)',
                    borderColor: active ? 'var(--accent-main)' : done ? 'transparent' : 'var(--border-main)',
                  }}
                >
                  {done ? '✓' : i + 1}. {s.label}
                </button>
              );
            })}
          </div>

          {/* Step header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold a-text-main tracking-tight transition-colors mb-2">{STEPS[step].label}</h1>
            <p className="text-sm a-text-muted transition-colors">{STEPS[step].description}</p>
          </div>

          {/* Animated form panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: direction * 15, filter: 'blur(2px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: direction * -15, filter: 'blur(2px)' }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              {STEPS[step].component}
            </motion.div>
          </AnimatePresence>

          {/* ── BOTTOM NAVIGATION ── */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t a-border-light transition-colors">
            <button
              onClick={() => step > 0 && goTo(step - 1)}
              disabled={step === 0}
              className="a-btn a-btn-prev uppercase tracking-wide text-xs"
            >
              <ArrowLeft size={16} />
              Previous
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => goTo(step + 1)}
                className="a-btn a-btn-primary uppercase tracking-wide text-xs px-8"
              >
                Next Step
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSeal}
                disabled={saving || saved}
                className="a-btn a-btn-primary uppercase tracking-wide text-xs px-8"
                style={{
                  background: saved ? 'var(--success-main)' : '',
                  color: saved ? (isDark ? '#052E16' : '#fff') : '',
                }}
              >
                {saved ? (
                  <>
                    <Check size={16} />
                    Saved!
                  </>
                ) : saving ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-current border-t-transparent rounded-full opacity-60"
                    />
                    Saving…
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Save & Publish
                  </>
                )}
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
