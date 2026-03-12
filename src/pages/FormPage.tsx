import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ChevronRight, Check, Users, MapPin, Calendar, Hotel, BookOpen, Shirt, PlaneTakeoff, ArrowLeft, Send, Sun, Moon, Sparkles, LayoutTemplate, Building2 } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import type { EventConfig, HotelConfig, PalaceEventConfig, SouthIndianConfig, StoryConfig, VenueConfig } from '../weddingConfig';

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

  const setGroom = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, groom: val }));
  }, [setConfig]);

  const setBride = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, bride: val }));
  }, [setConfig]);

  const setDate = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, date: val }));
  }, [setConfig]);

  const setCeremonyTime = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, ceremonyTime: val }));
  }, [setConfig]);

  const setCity = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, city: val }));
  }, [setConfig]);

  const setState = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, state: val }));
  }, [setConfig]);

  const setGroomParents = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, groomParents: val }));
  }, [setConfig]);

  const setBrideParents = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, brideParents: val }));
  }, [setConfig]);

  const setGroomFamilyBlessing = useCallback((val: string) => {
    setConfig((prev) => ({ ...prev, groomFamilyBlessing: val }));
  }, [setConfig]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
      <Field label="Groom's Full Name" hint="First and Last Name">
        <Input key="groom" value={config.groom} onChange={setGroom} placeholder="e.g. Rajesh Kumar" />
      </Field>
      <Field label="Bride's Full Name" hint="First and Last Name">
        <Input key="bride" value={config.bride} onChange={setBride} placeholder="e.g. Priya Sharma" />
      </Field>
      <Field label="Wedding Date">
        <Input key="date" value={config.date} onChange={setDate} type="date" />
      </Field>
      <Field label="Ceremony Time" hint="24-hour format (e.g. 16:00:00)">
        <Input key="ceremonyTime" value={config.ceremonyTime} onChange={setCeremonyTime} placeholder="16:00:00" />
      </Field>
      <Field label="City">
        <Input key="city" value={config.city} onChange={setCity} placeholder="e.g. Mahabalipuram" />
      </Field>
      <Field label="State">
        <Input key="state" value={config.state} onChange={setState} placeholder="e.g. Tamil Nadu" />
      </Field>
      <Field label="Groom's Parents" hint='e.g. "Mrs. X & Mr. Y"'>
        <Input key="groomParents" value={config.groomParents} onChange={setGroomParents} placeholder="e.g. Mrs. Reena & Mr. Rajiv Kapoor" />
      </Field>
      <Field label="Bride's Parents" hint='e.g. "Mrs. X & Mr. Y"'>
        <Input key="brideParents" value={config.brideParents} onChange={setBrideParents} placeholder="e.g. Mrs. Shalini & Mr. Aakash Mittal" />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Family Blessing" hint="Senior family members' names shown above parents">
          <Input key="groomFamilyBlessing" value={config.groomFamilyBlessing} onChange={setGroomFamilyBlessing} placeholder="e.g. Smt. Lata Devi & Sm. Kamal Kapoor" />
        </Field>
      </div>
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

      {/* ── South Indian Template Colours ── */}
      <div className="mt-6 pt-6 border-t a-border-light">
        <h3 className="text-sm font-semibold a-text-main mb-1 transition-colors">South Indian Template Colours</h3>
        <p className="text-xs a-text-muted mb-4 transition-colors">Choose a colour palette for the South Indian invitation template.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {PALETTE_PRESETS.map((p) => {
            const isSelected = config.southIndian.colorPalette === p.key;
            return (
              <button
                key={p.key}
                onClick={() =>
                  setConfig((prev) => ({
                    ...prev,
                    southIndian: { ...prev.southIndian, colorPalette: p.key as SouthIndianConfig['colorPalette'] },
                  }))
                }
                className="text-left rounded-2xl overflow-hidden transition-all"
                style={{
                  border: isSelected ? '2px solid var(--accent-main)' : '1px solid var(--border-main)',
                  boxShadow: isSelected ? '0 0 0 3px var(--accent-bg)' : 'var(--shadow-card)',
                }}
              >
                <div className="h-16 flex items-center justify-center gap-2 px-4" style={{ background: p.bg }}>
                  {p.swatches.map((color) => (
                    <div key={color} className="w-7 h-7 rounded-full" style={{ background: color, border: '2px solid rgba(255,255,255,0.2)' }} />
                  ))}
                </div>
                <div className="p-3 a-bg-card flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold a-text-main">{p.name}</p>
                    <p className="text-xs a-text-muted mt-0.5">{p.tagline}</p>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--accent-main)' }}>
                      <Check size={12} style={{ color: 'var(--bg-main)' }} />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-xs a-text-muted mb-3 transition-colors">Optional: override individual colours with custom hex values.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5">
          <Field label="Primary" hint="e.g. #8B1A1A">
            <div className="flex gap-2 items-center">
              {config.southIndian.customPrimaryColor && (
                <div className="w-7 h-7 rounded-lg flex-shrink-0 border a-border-main" style={{ background: config.southIndian.customPrimaryColor }} />
              )}
              <Input
                value={config.southIndian.customPrimaryColor}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, customPrimaryColor: v } }))}
                placeholder="#8B1A1A"
              />
            </div>
          </Field>
          <Field label="Secondary" hint="e.g. #D4AF37">
            <div className="flex gap-2 items-center">
              {config.southIndian.customSecondaryColor && (
                <div className="w-7 h-7 rounded-lg flex-shrink-0 border a-border-main" style={{ background: config.southIndian.customSecondaryColor }} />
              )}
              <Input
                value={config.southIndian.customSecondaryColor}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, customSecondaryColor: v } }))}
                placeholder="#D4AF37"
              />
            </div>
          </Field>
          <Field label="Accent" hint="e.g. #C9902A">
            <div className="flex gap-2 items-center">
              {config.southIndian.customAccentColor && (
                <div className="w-7 h-7 rounded-lg flex-shrink-0 border a-border-main" style={{ background: config.southIndian.customAccentColor }} />
              )}
              <Input
                value={config.southIndian.customAccentColor}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, customAccentColor: v } }))}
                placeholder="#C9902A"
              />
            </div>
          </Field>
        </div>

        <Field label="Motif Style">
          <select
            value={config.southIndian.motif}
            onChange={(e) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, motif: e.target.value as SouthIndianConfig['motif'] } }))}
            style={{
              background: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-main)',
              borderRadius: '8px',
              padding: '8px 12px',
              fontSize: '13px',
              width: '100%',
            }}
          >
            <option value="kolam">Kolam (geometric)</option>
            <option value="lotus">Lotus</option>
            <option value="temple">Temple gopuram</option>
            <option value="mango">Mango / paisley</option>
          </select>
        </Field>
      </div>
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

      {/* ── South Indian Template Settings ── */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold a-text-main mb-1 transition-colors">South Indian Template</h3>
        <p className="text-xs a-text-muted mb-4 transition-colors">These fields appear in the South Indian invitation template.</p>
        <div className="a-bg-card border a-border-main rounded-xl p-5 transition-colors">
          <div className="sm:col-span-2">
            <Field label="Opening Shloka / Blessing" hint="Tamil or Sanskrit — shown in hero and blessings section">
              <Input
                value={config.southIndian.shloka}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, shloka: v } }))}
                placeholder="வாழ்க வளமுடன் | ॐ श्री गणेशाय नमः"
              />
            </Field>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
            <Field label="Hashtag">
              <Input
                value={config.southIndian.hashtag}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, hashtag: v } }))}
                placeholder="#SiddharthWedAnjali"
              />
            </Field>
            <Field label="Instagram URL">
              <Input
                value={config.southIndian.instagramUrl}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, instagramUrl: v } }))}
                placeholder="https://www.instagram.com/..."
              />
            </Field>
            <Field label="Copyright Text">
              <Input
                value={config.southIndian.copyrightText}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, copyrightText: v } }))}
                placeholder="© Made with love 2026"
              />
            </Field>
            <Field label="Sub-Events Info" hint="Shown below the events section header">
              <Input
                value={config.southIndian.subEventsDays}
                onChange={(v) => setConfig((prev) => ({ ...prev, southIndian: { ...prev.southIndian, subEventsDays: v } }))}
                placeholder="Celebrations across two auspicious days"
              />
            </Field>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Palace Step ──────────────────────────────────────────────────────────────

function PalaceStep() {
  const { config, setConfig } = useWedding();
  const palace = config.palace;

  const setField = (key: keyof typeof palace) => (val: string) =>
    setConfig((prev) => ({ ...prev, palace: { ...prev.palace, [key]: val } }));

  const updateEvent = (index: number, field: keyof PalaceEventConfig, value: string) => {
    setConfig((prev) => {
      const events = prev.palace.events.map((e, i) => (i === index ? { ...e, [field]: value } : e));
      return { ...prev, palace: { ...prev.palace, events } };
    });
  };

  const addEvent = () => {
    setConfig((prev) => ({
      ...prev,
      palace: {
        ...prev.palace,
        events: [
          ...prev.palace.events,
          { id: `event-${Date.now()}`, name: '', day: '', date: '', venue: '', time: '', mapUrl: '' },
        ],
      },
    }));
  };

  const removeEvent = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      palace: { ...prev.palace, events: prev.palace.events.filter((_, i) => i !== index) },
    }));
  };

  return (
    <div>
      <div className="p-4 mb-5 rounded-xl a-bg-card border a-border-main a-text-muted text-sm flex items-start gap-3 transition-colors">
        <span className="text-xl leading-none">🏰</span>
        <p>Configure the Palace template — events, hashtag, logistics and footer details.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
        <Field label="Blessing Text">
          <Input value={palace.blessing} onChange={setField('blessing')} placeholder="ॐ श्री गणेशाय नम" />
        </Field>
        <Field label="Hashtag">
          <Input value={palace.hashtag} onChange={setField('hashtag')} placeholder="#YourHashtag" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Invite Text" hint="Shown above couple names">
            <Input value={palace.inviteText} onChange={setField('inviteText')} placeholder="You to join us in the wedding celebrations of" />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Weather Note">
            <Input value={palace.weather} onChange={setField('weather')} placeholder="It will be mostly sunny..." />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Hotel Recommendation">
            <Input value={palace.hotelRecommendation} onChange={setField('hotelRecommendation')} placeholder="We recommend..." />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Parking Info">
            <Input value={palace.parking} onChange={setField('parking')} placeholder="Valet parking available..." />
          </Field>
        </div>
        <Field label="WhatsApp Number" hint="e.g. 919876543210">
          <Input value={palace.whatsappNumber} onChange={setField('whatsappNumber')} placeholder="91XXXXXXXXXX" />
        </Field>
        <Field label="Instagram URL">
          <Input value={palace.instagramUrl} onChange={setField('instagramUrl')} placeholder="https://www.instagram.com/..." />
        </Field>
        <Field label="Copyright Text">
          <Input value={palace.copyrightText} onChange={setField('copyrightText')} placeholder="© Your Name 2026" />
        </Field>
      </div>

      <h3 className="text-sm font-semibold a-text-main mb-4 mt-2 transition-colors">Events</h3>
      {palace.events.map((event, i) => (
        <CardBlock key={event.id} title={`Event ${i + 1}: ${event.name || 'Untitled'}`} onRemove={palace.events.length > 1 ? () => removeEvent(i) : undefined}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5">
            <Field label="Event Name">
              <Input value={event.name} onChange={(v) => updateEvent(i, 'name', v)} placeholder="Mehendi" />
            </Field>
            <Field label="Day">
              <Input value={event.day} onChange={(v) => updateEvent(i, 'day', v)} placeholder="Friday" />
            </Field>
            <Field label="Date">
              <Input value={event.date} onChange={(v) => updateEvent(i, 'date', v)} placeholder="March 9th 2026" />
            </Field>
            <Field label="Time">
              <Input value={event.time} onChange={(v) => updateEvent(i, 'time', v)} placeholder="6pm Onwards" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Venue">
                <Input value={event.venue} onChange={(v) => updateEvent(i, 'venue', v)} placeholder="Rambagh, Jaipur" />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Map URL">
                <Input value={event.mapUrl} onChange={(v) => updateEvent(i, 'mapUrl', v)} placeholder="https://maps.google.com/..." />
              </Field>
            </div>
          </div>
        </CardBlock>
      ))}
      <AddButton onClick={addEvent} label="Add Another Event" />
    </div>
  );
}

// ─── Colour Palette Step ─────────────────────────────────────────────────────

const PALETTE_PRESETS = [
  {
    key: 'muhurtham',
    name: 'Muhurtham Classic',
    tagline: 'Deep crimson & temple gold',
    swatches: ['#8B1A1A', '#D4AF37', '#C9902A', '#2D6A4F'],
    bg: 'linear-gradient(135deg, #0D0705 0%, #2A0A05 100%)',
  },
  {
    key: 'kanjeevaram',
    name: 'Kanjeevaram Silk',
    tagline: 'Rich plum & antique gold',
    swatches: ['#6B2737', '#C8963E', '#E8B86D', '#3A5A40'],
    bg: 'linear-gradient(135deg, #0A0608 0%, #1F0B14 100%)',
  },
  {
    key: 'temple',
    name: 'Temple Sunset',
    tagline: 'Burnt ochre & marigold',
    swatches: ['#7B3F00', '#FFB347', '#FF8C42', '#386641'],
    bg: 'linear-gradient(135deg, #080502 0%, #200C02 100%)',
  },
  {
    key: 'peacock',
    name: 'Peacock Blue',
    tagline: 'Teal & deep ocean',
    swatches: ['#003049', '#00B4D8', '#48CAE4', '#2D6A4F'],
    bg: 'linear-gradient(135deg, #020609 0%, #031220 100%)',
  },
] as const;

// ─── Template Step ────────────────────────────────────────────────────────────

function TemplateStep() {
  const { config } = useWedding();
  const navigate = useNavigate();
  const slug = config.footer?.slug || 'siddharth-anjali';

  const templates = [
    {
      id: 'elegant',
      name: 'Elegant',
      tagline: 'Dark luxury with gold accents',
      description: 'A timeless, full-screen invitation with rich dark tones, gold typography, countdown timer, venue cards, and love story chapters.',
      badge: 'Classic',
      accent: '#D7B538',
      bg: 'linear-gradient(135deg, #0a0907 0%, #1a1208 60%, #2a1a08 100%)',
      preview: ['Hero video background', 'Countdown timer', 'Venue cards', 'Love story', 'Gallery'],
      onClick: () => window.open(`/${slug}`, '_blank'),
    },
    {
      id: '3d',
      name: '3D Modern',
      tagline: 'Contemporary with smooth scrolling',
      description: 'A modern city-style invitation with parallax hero, blessings, events timeline, and RSVP — built with smooth Lenis scrolling.',
      badge: 'Modern',
      accent: '#6366f1',
      bg: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #312e81 100%)',
      preview: ['Parallax hero', 'Parental blessings', 'Events timeline', 'Couple story', 'RSVP info'],
      onClick: () => navigate('/3d-preview'),
    },
    {
      id: 'palace',
      name: 'Palace',
      tagline: 'Royal Jaipur palace aesthetic',
      description: 'A lush, ornate palace-style invitation with event cards, things to know, countdown timer, and an Instagram CTA — inspired by Rambagh Palace.',
      badge: 'Regal',
      accent: '#E7930088',
      bg: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 60%, #5c2800 100%)',
      preview: ['6 event cards', 'Weather & logistics', 'Countdown', 'Instagram CTA', 'Hashtag'],
      onClick: () => window.open('/palace', '_blank'),
    },
    {
      id: 'southindian',
      name: 'South Indian',
      tagline: 'Parallax · Kolam · Kanjeevaram',
      description: 'A lush South Indian invitation with parallax hero, animated Kolam dividers, banana leaf event cards, and a Kanjeevaram-inspired colour palette.',
      badge: 'Heritage',
      accent: '#D4AF37',
      bg: 'linear-gradient(135deg, #0D0705 0%, #2A0A05 50%, #1A0A08 100%)',
      preview: ['Parallax hero', 'Kolam dividers', 'Event cards', 'Love story', 'Countdown'],
      onClick: () => window.open('/south-indian', '_blank'),
    },
  ];

  return (
    <div>
      <div className="p-4 mb-6 rounded-xl a-bg-card border a-border-main a-text-muted text-sm flex items-start gap-3 transition-colors">
        <span className="text-xl leading-none">🎨</span>
        <p>Choose a template style for your invitation. Click <strong>Preview</strong> to see it live with your entered details.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {templates.map((t) => (
          <div
            key={t.id}
            className="a-bg-card border a-border-main rounded-2xl overflow-hidden transition-all hover:shadow-lg group"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            {/* Visual preview thumbnail */}
            <div
              className="h-44 flex flex-col items-center justify-center gap-2 relative overflow-hidden"
              style={{ background: t.bg }}
            >
              <span className="text-xs font-bold px-3 py-1 rounded-full absolute top-3 right-3"
                style={{ background: t.accent + '22', color: t.accent, border: `1px solid ${t.accent}44` }}>
                {t.badge}
              </span>
              <div className="text-center px-4">
                <div className="font-serif text-2xl mb-1" style={{ color: t.accent }}>
                  {config.groom || 'Groom'} & {config.bride || 'Bride'}
                </div>
                <div className="text-xs opacity-60" style={{ color: '#fff' }}>
                  {config.date || 'Wedding Date'}
                </div>
              </div>
              <div className="flex gap-1.5 mt-2 flex-wrap justify-center px-4">
                {t.preview.map((feature) => (
                  <span key={feature} className="text-xs px-2 py-0.5 rounded-full opacity-70"
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            {/* Card body */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-sm font-bold a-text-main">{t.name}</h3>
                  <p className="text-xs a-text-muted mt-0.5">{t.tagline}</p>
                </div>
              </div>
              <p className="text-xs a-text-light leading-relaxed mb-4">{t.description}</p>
              <button
                onClick={t.onClick}
                className="a-btn a-btn-primary w-full text-xs uppercase tracking-wide"
                style={{ background: t.accent }}
              >
                Preview Template
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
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
  { label: 'Palace', description: 'Palace template events & details', icon: Building2, component: <PalaceStep /> },
  { label: 'Template', description: 'Choose your invitation style', icon: LayoutTemplate, component: <TemplateStep /> },
];

// ─── Main Form Layout ─────────────────────────────────────────────────────────

export default function FormPage() {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isDark, setIsDark] = useState(true);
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
