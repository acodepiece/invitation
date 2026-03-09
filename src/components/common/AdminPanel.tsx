import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2 } from 'lucide-react';
import { useWedding } from '../../context/WeddingContext';
import type { EventConfig, HotelConfig, StoryConfig, VenueConfig } from '../../weddingConfig';

const TABS = ['Couple', 'Venues', 'Programme', 'Stay', 'Our Story', 'Dress Code', 'Travel'] as const;
type Tab = typeof TABS[number];

const inputClass =
  'w-full px-3 py-2 rounded text-sm font-elegant outline-none transition-all duration-200 ' +
  'bg-[rgba(255,255,255,0.04)] border border-[rgba(215,181,56,0.2)] ' +
  'text-[rgba(247,231,206,0.85)] placeholder-[rgba(247,231,206,0.25)] ' +
  'focus:border-[rgba(215,181,56,0.7)] focus:shadow-[0_0_0_2px_rgba(215,181,56,0.12)]';

const labelClass = 'block text-[10px] tracking-[0.2em] uppercase font-sans font-light mb-1 text-[#D7B538]';

function Label({ children }: { children: React.ReactNode }) {
  return <label className={labelClass}>{children}</label>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      className={inputClass}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

function Textarea({
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      className={inputClass + ' resize-none leading-relaxed'}
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

function SectionDivider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px flex-1 bg-[rgba(215,181,56,0.15)]" />
      <span className="text-[10px] tracking-[0.2em] uppercase font-sans text-[rgba(215,181,56,0.5)]">{children}</span>
      <div className="h-px flex-1 bg-[rgba(215,181,56,0.15)]" />
    </div>
  );
}

// ─── TAB PANELS ─────────────────────────────────────────────────────────────

function CoupleTab() {
  const { config, setConfig } = useWedding();
  const set = (key: keyof typeof config) => (val: string) =>
    setConfig((prev) => ({ ...prev, [key]: val }));

  return (
    <div>
      <Field label="Groom's Name">
        <Input value={config.groom} onChange={set('groom')} placeholder="Groom" />
      </Field>
      <Field label="Bride's Name">
        <Input value={config.bride} onChange={set('bride')} placeholder="Bride" />
      </Field>
      <Field label="Wedding Date">
        <Input value={config.date} onChange={set('date')} type="date" />
      </Field>
      <Field label="Ceremony Time (24h, e.g. 16:00:00)">
        <Input value={config.ceremonyTime} onChange={set('ceremonyTime')} placeholder="16:00:00" />
      </Field>
      <Field label="City">
        <Input value={config.city} onChange={set('city')} placeholder="Mahabalipuram" />
      </Field>
      <Field label="State">
        <Input value={config.state} onChange={set('state')} placeholder="Tamil Nadu" />
      </Field>
    </div>
  );
}

function VenuesTab() {
  const { config, setConfig } = useWedding();

  const update = (index: number, field: keyof VenueConfig, value: string) => {
    setConfig((prev) => {
      const venues = prev.venues.map((v, i) => (i === index ? { ...v, [field]: value } : v));
      return { ...prev, venues };
    });
  };

  return (
    <div className="space-y-6">
      {config.venues.map((venue, i) => (
        <div key={i}>
          <SectionDivider>Venue {i + 1}</SectionDivider>
          <Field label="Label (e.g. Muhurtham)">
            <Input value={venue.label} onChange={(v) => update(i, 'label', v)} />
          </Field>
          <Field label="Venue Name">
            <Input value={venue.name} onChange={(v) => update(i, 'name', v)} />
          </Field>
          <Field label="Location">
            <Input value={venue.location} onChange={(v) => update(i, 'location', v)} />
          </Field>
          <Field label="Note">
            <Textarea value={venue.note} onChange={(v) => update(i, 'note', v)} rows={2} />
          </Field>
        </div>
      ))}
    </div>
  );
}

function ProgrammeTab() {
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
    <div className="space-y-6">
      {config.timeline.map((event, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-3">
            <SectionDivider>Event {i + 1}</SectionDivider>
            {config.timeline.length > 1 && (
              <button
                onClick={() => removeEvent(i)}
                className="ml-3 flex-shrink-0 text-[rgba(215,181,56,0.4)] hover:text-[rgba(215,181,56,0.9)] transition-colors"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          <Field label="Time">
            <Input value={event.time} onChange={(v) => update(i, 'time', v)} placeholder="4:00 PM" />
          </Field>
          <Field label="Title">
            <Input value={event.title} onChange={(v) => update(i, 'title', v)} placeholder="Event title" />
          </Field>
          <Field label="Subtitle">
            <Input value={event.subtitle} onChange={(v) => update(i, 'subtitle', v)} placeholder="Description" />
          </Field>
        </div>
      ))}
      <button
        onClick={addEvent}
        className="flex items-center gap-2 text-xs font-sans font-light text-[rgba(215,181,56,0.6)] hover:text-[#D7B538] transition-colors py-2"
      >
        <Plus size={13} />
        Add Event
      </button>
    </div>
  );
}

function StayTab() {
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
    <div className="space-y-6">
      {config.hotels.map((hotel, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-3">
            <SectionDivider>Hotel {i + 1}</SectionDivider>
            {config.hotels.length > 1 && (
              <button
                onClick={() => removeHotel(i)}
                className="ml-3 flex-shrink-0 text-[rgba(215,181,56,0.4)] hover:text-[rgba(215,181,56,0.9)] transition-colors"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          <Field label="Hotel Name">
            <Input value={hotel.name} onChange={(v) => update(i, 'name', v)} placeholder="Hotel name" />
          </Field>
          <Field label="Location">
            <Input value={hotel.location} onChange={(v) => update(i, 'location', v)} placeholder="City, Area" />
          </Field>
          <Field label="Tag (e.g. Official Venue Hotel)">
            <Input value={hotel.tag} onChange={(v) => update(i, 'tag', v)} placeholder="Tag label" />
          </Field>
          <Field label="Note">
            <Textarea value={hotel.note} onChange={(v) => update(i, 'note', v)} rows={2} />
          </Field>
        </div>
      ))}
      <button
        onClick={addHotel}
        className="flex items-center gap-2 text-xs font-sans font-light text-[rgba(215,181,56,0.6)] hover:text-[#D7B538] transition-colors py-2"
      >
        <Plus size={13} />
        Add Hotel
      </button>
    </div>
  );
}

function OurStoryTab() {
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
    <div className="space-y-6">
      {config.loveStory.map((story, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-3">
            <SectionDivider>Chapter {i + 1}</SectionDivider>
            {config.loveStory.length > 1 && (
              <button
                onClick={() => removeStory(i)}
                className="ml-3 flex-shrink-0 text-[rgba(215,181,56,0.4)] hover:text-[rgba(215,181,56,0.9)] transition-colors"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          <Field label="Year">
            <Input value={story.year} onChange={(v) => update(i, 'year', v)} placeholder="2019" />
          </Field>
          <Field label="Title">
            <Input value={story.title} onChange={(v) => update(i, 'title', v)} placeholder="Chapter title" />
          </Field>
          <Field label="Description">
            <Textarea value={story.description} onChange={(v) => update(i, 'description', v)} rows={3} />
          </Field>
        </div>
      ))}
      <button
        onClick={addStory}
        className="flex items-center gap-2 text-xs font-sans font-light text-[rgba(215,181,56,0.6)] hover:text-[#D7B538] transition-colors py-2"
      >
        <Plus size={13} />
        Add Chapter
      </button>
    </div>
  );
}

function DressCodeTab() {
  const { config, setConfig } = useWedding();

  return (
    <div>
      <Field label="Ladies (one item per line)">
        <Textarea
          value={config.dresscode.ladies.join('\n')}
          onChange={(v) =>
            setConfig((prev) => ({
              ...prev,
              dresscode: { ...prev.dresscode, ladies: v.split('\n') },
            }))
          }
          rows={4}
          placeholder="Kanjeevaram saree&#10;Traditional jewellery..."
        />
      </Field>
      <Field label="Gents (one item per line)">
        <Textarea
          value={config.dresscode.gents.join('\n')}
          onChange={(v) =>
            setConfig((prev) => ({
              ...prev,
              dresscode: { ...prev.dresscode, gents: v.split('\n') },
            }))
          }
          rows={4}
          placeholder="Veshti with silk shirt&#10;Sherwani..."
        />
      </Field>
      <Field label="Palette Colours (comma-separated)">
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
          placeholder="Deep Ruby, Marigold, Emerald..."
        />
      </Field>
      <Field label="Palette Note">
        <Textarea
          value={config.dresscode.paletteNote}
          onChange={(v) =>
            setConfig((prev) => ({
              ...prev,
              dresscode: { ...prev.dresscode, paletteNote: v },
            }))
          }
          rows={2}
        />
      </Field>
    </div>
  );
}

function TravelTab() {
  const { config, setConfig } = useWedding();
  const setAirport =
    (key: keyof typeof config.airport) => (val: string) =>
      setConfig((prev) => ({ ...prev, airport: { ...prev.airport, [key]: val } }));

  return (
    <div>
      <SectionDivider>Airport</SectionDivider>
      <Field label="Airport Code">
        <Input value={config.airport.code} onChange={setAirport('code')} placeholder="MAA" />
      </Field>
      <Field label="Airport Name">
        <Input value={config.airport.name} onChange={setAirport('name')} placeholder="Chennai International Airport" />
      </Field>
      <Field label="Distance Note">
        <Input
          value={config.airport.distanceNote}
          onChange={setAirport('distanceNote')}
          placeholder="Approx. 1 hour via East Coast Road"
        />
      </Field>
      <Field label="Shuttle Note">
        <Textarea value={config.airport.shuttleNote} onChange={setAirport('shuttleNote')} rows={3} />
      </Field>
      <SectionDivider>Footer</SectionDivider>
      <Field label="Footer Tagline">
        <Input
          value={config.footer.tagline}
          onChange={(v) =>
            setConfig((prev) => ({ ...prev, footer: { tagline: v } }))
          }
          placeholder="Made with love..."
        />
      </Field>
    </div>
  );
}

// ─── MAIN PANEL ─────────────────────────────────────────────────────────────

function PanelContent({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<Tab>('Couple');
  const { resetConfig } = useWedding();

  const handleReset = () => {
    if (window.confirm('Reset all wedding details to defaults?')) {
      resetConfig();
    }
  };

  const tabContent: Record<Tab, React.ReactNode> = {
    Couple: <CoupleTab />,
    Venues: <VenuesTab />,
    Programme: <ProgrammeTab />,
    Stay: <StayTab />,
    'Our Story': <OurStoryTab />,
    'Dress Code': <DressCodeTab />,
    Travel: <TravelTab />,
  };

  return (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 z-[9998]"
        style={{ background: 'rgba(15,6,7,0.85)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="fixed top-0 right-0 bottom-0 z-[9999] flex flex-col w-full md:w-[520px]"
        style={{
          background: '#120709',
          borderLeft: '1px solid rgba(215,181,56,0.25)',
          boxShadow: '-8px 0 60px rgba(0,0,0,0.6)',
        }}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 280 }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(215,181,56,0.12)' }}
        >
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase font-sans font-light text-[rgba(215,181,56,0.5)] mb-0.5">
              Admin
            </p>
            <h2 className="font-elegant text-lg font-light text-[rgba(247,231,206,0.9)]">
              Wedding Details
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-[rgba(215,181,56,0.4)] hover:text-[#D7B538] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 px-4 py-3 overflow-x-auto flex-shrink-0 scrollbar-none"
          style={{ borderBottom: '1px solid rgba(215,181,56,0.12)' }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-sans font-light tracking-wide transition-all duration-200"
              style={
                activeTab === tab
                  ? {
                    background: 'rgba(215,181,56,0.15)',
                    border: '1px solid rgba(215,181,56,0.4)',
                    color: '#D7B538',
                  }
                  : {
                    background: 'transparent',
                    border: '1px solid transparent',
                    color: 'rgba(247,231,206,0.4)',
                  }
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {tabContent[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 flex items-center justify-between flex-shrink-0"
          style={{ borderTop: '1px solid rgba(215,181,56,0.12)' }}
        >
          <button
            onClick={handleReset}
            className="text-xs font-sans font-light text-[rgba(215,181,56,0.35)] hover:text-[rgba(215,181,56,0.7)] transition-colors tracking-wide"
          >
            Reset to Defaults
          </button>
          <button
            onClick={onClose}
            className="luxury-btn px-5 py-2 text-xs tracking-[0.15em] uppercase font-sans font-light"
          >
            Save &amp; Close
          </button>
        </div>
      </motion.div>
    </>
  );
}

export default function AdminPanel() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    window.addEventListener('keydown', escHandler);
    return () => {
      window.removeEventListener('keydown', handler);
      window.removeEventListener('keydown', escHandler);
    };
  }, []);

  return createPortal(
    <AnimatePresence>
      {open && <PanelContent onClose={() => setOpen(false)} />}
    </AnimatePresence>,
    document.body,
  );
}
