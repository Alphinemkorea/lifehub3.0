import React, { useState, useMemo } from 'react';
import {
  Users,
  BookOpen,
  Plus,
  Heart,
  Smile,
  PhoneCall,
  Calendar,
  Sparkles,
  Trash2,
  Search,
  Music,
  Image as ImageIcon,
  Download,
  ListChecks,
  Printer
} from 'lucide-react';

export const SocialModule = ({
  data,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onAddCircleFriend,
  onDeleteCircleFriend,
  onLogContactDate,
  onAddLifeLoopSpace,
  onAddSpaceMoment,
}) => {
  const [activeTab, setActiveTab] = useState('journal'); // 'journal' | 'lifeloop' | 'circle'

  // Modals
  const [showJournalModal, setShowJournalModal] = useState(false);
  const [showFriendModal, setShowFriendModal] = useState(false);
  const [showSpaceModal, setShowSpaceModal] = useState(false);
  const [showScrapbookModal, setShowScrapbookModal] = useState(false);

  // Search & Filter state
  const [journalSearch, setJournalSearch] = useState('');
  const [selectedMoodFilter, setSelectedMoodFilter] = useState('all');

  // Journal Form State
  const [journalTitle, setJournalTitle] = useState('');
  const [journalContent, setJournalContent] = useState('');
  const [journalMood, setJournalMood] = useState('Happy');
  const [journalSongTitle, setJournalSongTitle] = useState('');
  const [journalSongArtist, setJournalSongArtist] = useState('');
  const [journalHighlights, setJournalHighlights] = useState('');
  const [journalTags, setJournalTags] = useState('');

  // Friend Form State
  const [friendName, setFriendName] = useState('');
  const [relationship, setRelationship] = useState('Friend');
  const [reachoutFreq, setReachoutFreq] = useState('weekly');
  const [friendNotes, setFriendNotes] = useState('');

  // LifeLoop Space Form State
  const [spaceName, setSpaceName] = useState('');
  const [spaceDesc, setSpaceDesc] = useState('');

  const safeFriends = data?.circleFriends || [];
  const safeEntries = data?.journalEntries || [];
  const safeSpaces = data?.lifeLoopSpaces || [];

  // Filtered Journal Reflections
  const filteredEntries = useMemo(() => {
    return safeEntries.filter((entry) => {
      const matchesSearch =
        !journalSearch.trim() ||
        (entry.content || '').toLowerCase().includes(journalSearch.toLowerCase()) ||
        (entry.title || '').toLowerCase().includes(journalSearch.toLowerCase()) ||
        (entry.tags || []).some((t) => t.toLowerCase().includes(journalSearch.toLowerCase()));

      const matchesMood = selectedMoodFilter === 'all' || entry.mood === selectedMoodFilter;
      return matchesSearch && matchesMood;
    });
  }, [safeEntries, journalSearch, selectedMoodFilter]);

  const handleJournalSubmit = (e) => {
    e.preventDefault();
    if (!journalContent.trim()) return;

    const highlightsList = journalHighlights
      .split('\n')
      .map((h) => h.trim().replace(/^[-•*]\s*/, ''))
      .filter(Boolean);

    const tagsList = journalTags
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    if (onAddJournalEntry) {
      onAddJournalEntry({
        title: journalTitle.trim() || 'Daily Reflection',
        content: journalContent.trim(),
        mood: journalMood,
        date: new Date().toISOString().split('T')[0],
        tags: tagsList,
        highlights: highlightsList,
        songOfTheDay: journalSongTitle.trim()
          ? {
              title: journalSongTitle.trim(),
              artist: journalSongArtist.trim() || 'Artist',
            }
          : undefined,
      });
    }

    setJournalTitle('');
    setJournalContent('');
    setJournalSongTitle('');
    setJournalSongArtist('');
    setJournalHighlights('');
    setJournalTags('');
    setShowJournalModal(false);
  };

  const handleFriendSubmit = (e) => {
    e.preventDefault();
    if (!friendName.trim()) return;

    if (onAddCircleFriend) {
      onAddCircleFriend({
        name: friendName.trim(),
        relationship,
        reachoutFrequency: reachoutFreq,
        notes: friendNotes.trim() || undefined,
        lastContactedDate: new Date().toISOString().split('T')[0],
      });
    }

    setFriendName('');
    setFriendNotes('');
    setShowFriendModal(false);
  };

  const handleSpaceSubmit = (e) => {
    e.preventDefault();
    if (!spaceName.trim()) return;

    if (onAddLifeLoopSpace) {
      onAddLifeLoopSpace({
        name: spaceName.trim(),
        description: spaceDesc.trim() || 'Shared moments and soundtrack',
        membersCount: 1,
        recentMoments: [],
      });
    }

    setSpaceName('');
    setSpaceDesc('');
    setShowSpaceModal(false);
  };

  const getMoodBadge = (mood) => {
    switch (mood?.toLowerCase()) {
      case 'happy':
      case 'grateful':
        return { label: 'Happy & Grateful', color: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300' };
      case 'motivated':
      case 'energized':
        return { label: 'Motivated', color: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300' };
      case 'calm':
        return { label: 'Calm', color: 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300' };
      case 'challenged':
        return { label: 'Challenged', color: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300' };
      default:
        return { label: 'Reflective', color: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300' };
    }
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Social & Journal</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Capture personal memories, reflections, and stay connected.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'journal' && (
            <button
              onClick={() => setShowJournalModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>Write Memory</span>
            </button>
          )}
          {activeTab === 'lifeloop' && (
            <button
              onClick={() => setShowSpaceModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>Create Space</span>
            </button>
          )}
          {activeTab === 'circle' && (
            <button
              onClick={() => setShowFriendModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Friend</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Sub-Tabs */}
      <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/60 text-xs font-semibold max-w-lg">
        <button
          onClick={() => setActiveTab('journal')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'journal'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Reflections ({safeEntries.length})
        </button>
        <button
          onClick={() => setActiveTab('lifeloop')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'lifeloop'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Spaces ({safeSpaces.length})
        </button>
        <button
          onClick={() => setActiveTab('circle')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'circle'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Inner Circle ({safeFriends.length})
        </button>
      </div>

      {/* 3. Tab 1: Journal & Reflections */}
      {activeTab === 'journal' && (
        <div className="space-y-4">
          {/* Search & Filter Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-3 shadow-2xs flex flex-col sm:flex-row gap-3 items-center justify-between transition-colors">
            <div className="relative w-full sm:w-80">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search reflections or tags..."
                value={journalSearch}
                onChange={(e) => setJournalSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-hidden text-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
              {['all', 'Happy', 'Motivated', 'Reflective', 'Calm'].map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMoodFilter(m)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-all shrink-0 ${
                    selectedMoodFilter === m
                      ? 'bg-pink-600 text-white shadow-2xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Entries Feed */}
          {filteredEntries.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No journal reflections found. Click "+ Write Memory" to start documenting your days.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEntries.map((entry) => {
                const moodBadge = getMoodBadge(entry.mood);
                return (
                  <div
                    key={entry.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3 transition-colors"
                  >
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-[11px] font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {entry.date}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${moodBadge.color}`}>
                            {moodBadge.label}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                          {entry.title || 'Daily Memory'}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        {entry.songOfTheDay && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-semibold">
                            <Music className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                            <span className="text-[11px]">"{entry.songOfTheDay.title}"</span>
                          </div>
                        )}
                        {onDeleteJournalEntry && (
                          <button
                            onClick={() => onDeleteJournalEntry(entry.id)}
                            className="p-1 text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Highlights */}
                    {entry.highlights && entry.highlights.length > 0 && (
                      <div className="p-3 rounded-xl bg-pink-50/50 dark:bg-pink-950/20 border border-pink-100 dark:border-pink-900/30 space-y-1.5">
                        <span className="text-xs font-bold text-pink-900 dark:text-pink-300 flex items-center gap-1.5">
                          <ListChecks className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
                          <span>Highlights:</span>
                        </span>
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                          {entry.highlights.map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-pink-500 font-bold">•</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Main Reflection Content */}
                    <p className="text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                      {entry.content}
                    </p>

                    {/* Tags */}
                    {entry.tags && entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        {entry.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 4. Tab 2: LifeLoop Spaces */}
      {activeTab === 'lifeloop' && (
        <div className="space-y-4">
          {safeSpaces.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No memory spaces created yet. Click "+ Create Space" to start a collaborative memory loop.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safeSpaces.map((space) => (
                <div
                  key={space.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{space.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{space.description}</p>
                    </div>
                    <span className="text-[10px] font-bold text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/60 px-2 py-0.5 rounded-full">
                      {space.membersCount || 1} Members
                    </span>
                  </div>

                  {space.recentMoments && space.recentMoments.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                        Recent Moments
                      </span>
                      {space.recentMoments.map((m) => (
                        <div
                          key={m.id}
                          className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                            <span>{m.author}</span>
                            <span className="text-slate-400 dark:text-slate-500 font-normal">{m.date}</span>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">{m.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. Tab 3: Inner Circle */}
      {activeTab === 'circle' && (
        <div className="space-y-4">
          {safeFriends.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No contacts in your inner circle yet. Click "+ Add Friend" to set reminders and stay connected.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {safeFriends.map((friend) => (
                <div
                  key={friend.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-2.5 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{friend.name}</h4>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{friend.relationship}</span>
                    </div>
                    {onDeleteCircleFriend && (
                      <button
                        onClick={() => onDeleteCircleFriend(friend.id)}
                        className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400 text-[11px]">Cadence:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 capitalize text-[11px]">
                      {friend.reachoutFrequency || 'Weekly'}
                    </span>
                  </div>

                  {onLogContactDate && (
                    <button
                      onClick={() => onLogContactDate(friend.id)}
                      className="w-full py-1.5 text-center text-xs font-semibold text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/40 hover:bg-pink-100 dark:hover:bg-pink-950/60 rounded-xl transition-colors"
                    >
                      Log Catch-up Today
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* WRITE MEMORY MODAL */}
      {showJournalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Write Daily Reflection</h3>
            <form onSubmit={handleJournalSubmit} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Title</label>
                <input
                  type="text"
                  value={journalTitle}
                  onChange={(e) => setJournalTitle(e.target.value)}
                  placeholder="e.g. Breakout Coding Session"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Mood</label>
                <select
                  value={journalMood}
                  onChange={(e) => setJournalMood(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                >
                  <option value="Happy">Happy</option>
                  <option value="Motivated">Motivated</option>
                  <option value="Reflective">Reflective</option>
                  <option value="Calm">Calm</option>
                  <option value="Challenged">Challenged</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Reflection Content</label>
                <textarea
                  rows={4}
                  required
                  value={journalContent}
                  onChange={(e) => setJournalContent(e.target.value)}
                  placeholder="What was on your mind today? What breakthroughs or learnings happened?"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Highlights (one per line)</label>
                <textarea
                  rows={2}
                  value={journalHighlights}
                  onChange={(e) => setJournalHighlights(e.target.value)}
                  placeholder="Shipped new feature&#10;Met with mentor"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowJournalModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-pink-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-pink-500"
                >
                  Save Reflection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD FRIEND MODAL */}
      {showFriendModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Inner Circle Friend</h3>
            <form onSubmit={handleFriendSubmit} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={friendName}
                  onChange={(e) => setFriendName(e.target.value)}
                  placeholder="e.g. Marcus Vance"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Relationship</label>
                  <input
                    type="text"
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    placeholder="Friend / Mentor"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Reachout Cadence</label>
                  <select
                    value={reachoutFreq}
                    onChange={(e) => setReachoutFreq(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="biweekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFriendModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-pink-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-pink-500"
                >
                  Save Friend
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE SPACE MODAL */}
      {showSpaceModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Create LifeLoop Space</h3>
            <form onSubmit={handleSpaceSubmit} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Space Name</label>
                <input
                  type="text"
                  required
                  value={spaceName}
                  onChange={(e) => setSpaceName(e.target.value)}
                  placeholder="e.g. Summer Coding Cohort"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={spaceDesc}
                  onChange={(e) => setSpaceDesc(e.target.value)}
                  placeholder="What is this space for?"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSpaceModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-pink-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-pink-500"
                >
                  Create Space
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
