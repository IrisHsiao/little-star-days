import { useEffect, useMemo, useState } from 'react';
import {
  activities,
  ageBands,
  categories,
  constraintOptions,
} from './data/activities.js';
import {
  getAgeBandLabel,
  getHtmlLang,
  getInitialLanguage,
  LANGUAGE_STORAGE_KEY,
  languageOptions,
  localizeActivity,
  localizeCategory,
  localizeConstraint,
  translate,
} from './i18n.js';

const STORAGE_KEY = 'little-star-days-v1';
const activityById = Object.fromEntries(
  activities.map((activity) => [activity.id, activity]),
);

function todayString() {
  return toDateInputValue(new Date());
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addMonths(date, months) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

function addDays(dateValue, days) {
  const next = new Date(`${dateValue}T12:00:00`);
  next.setDate(next.getDate() + days);
  return toDateInputValue(next);
}

function formatShortDate(dateValue, language = 'en') {
  const locale = language === 'zh-Hant' ? 'zh-TW' : 'en';
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
  }).format(new Date(`${dateValue}T12:00:00`));
}

function getCategory(categoryId, language) {
  return localizeCategory(categoryId, categories[categoryId], language);
}

function getActivityCopy(activity, language) {
  return localizeActivity(activity, language);
}

function getConstraintCopy(option, language) {
  return localizeConstraint(option, language);
}

function formatDuration(duration, language) {
  if (language === 'zh-Hant') {
    return duration.replace('min', '分鐘');
  }
  return duration;
}

function createId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

function emptyPlan() {
  return {
    selectedActivityIds: [],
    records: {},
    constraints: [],
    replacements: [],
  };
}

function normalizePlan(plan = {}) {
  return {
    selectedActivityIds: Array.isArray(plan.selectedActivityIds)
      ? plan.selectedActivityIds
      : [],
    records:
      plan.records && typeof plan.records === 'object' && !Array.isArray(plan.records)
        ? plan.records
        : {},
    constraints: Array.isArray(plan.constraints) ? plan.constraints : [],
    replacements: Array.isArray(plan.replacements) ? plan.replacements : [],
  };
}

function loadStoredData() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { children: [], plans: {} };
    }
    const parsed = JSON.parse(raw);
    const rawPlans =
      parsed.plans && typeof parsed.plans === 'object' && !Array.isArray(parsed.plans)
        ? parsed.plans
        : {};

    return {
      children: Array.isArray(parsed.children) ? parsed.children : [],
      plans: Object.fromEntries(
        Object.entries(rawPlans).map(([key, plan]) => [key, normalizePlan(plan)]),
      ),
    };
  } catch {
    return { children: [], plans: {} };
  }
}

function calculateAge(birthday, dateValue) {
  if (!birthday) {
    return { isValid: false, reasonKey: 'age.birthdayNeeded' };
  }

  const birthDate = new Date(`${birthday}T12:00:00`);
  const selectedDate = new Date(`${dateValue}T12:00:00`);
  if (Number.isNaN(birthDate.getTime()) || Number.isNaN(selectedDate.getTime())) {
    return { isValid: false, reasonKey: 'age.invalidDate' };
  }

  const months =
    (selectedDate.getFullYear() - birthDate.getFullYear()) * 12 +
    selectedDate.getMonth() -
    birthDate.getMonth() -
    (selectedDate.getDate() < birthDate.getDate() ? 1 : 0);

  if (months < 12 || months >= 72) {
    return {
      isValid: false,
      reasonKey: 'age.outOfRange',
    };
  }

  if (months < 24) {
    return { isValid: true, months, ageBand: '1-2', label: ageBands['1-2'] };
  }
  if (months < 36) {
    return { isValid: true, months, ageBand: '2-3', label: ageBands['2-3'] };
  }
  return { isValid: true, months, ageBand: '3-5', label: ageBands['3-5'] };
}

function planKey(childId, dateValue) {
  return `${childId}::${dateValue}`;
}

function getPlanFor(plans, childId, dateValue) {
  return normalizePlan(plans[planKey(childId, dateValue)]);
}

function getCompletedActivityIds(plan) {
  return plan.selectedActivityIds.filter(
    (id) => plan.records[id]?.status === 'completed',
  );
}

function getCompletedActivities(plan) {
  return getCompletedActivityIds(plan)
    .map((id) => activityById[id])
    .filter(Boolean);
}

function getPlanStats(plan) {
  const selected = plan.selectedActivityIds.length;
  const completed = getCompletedActivityIds(plan).length;
  return {
    selected,
    completed,
    percentage: selected === 0 ? 0 : Math.round((completed / selected) * 100),
  };
}

function getCompletedHistory(childId, plans) {
  return Object.entries(plans)
    .flatMap(([key, rawPlan]) => {
      const [planChildId, dateValue] = key.split('::');
      if (planChildId !== childId || !dateValue) {
        return [];
      }

      const plan = normalizePlan(rawPlan);
      return getCompletedActivityIds(plan)
        .map((activityId) => {
          const activity = activityById[activityId];
          if (!activity) {
            return null;
          }
          return {
            id: `${dateValue}-${activityId}`,
            date: dateValue,
            activity,
            record: plan.records[activityId] ?? {},
          };
        })
        .filter(Boolean);
    })
    .sort((a, b) => {
      if (a.date === b.date) {
        return a.activity.title.localeCompare(b.activity.title);
      }
      return a.date.localeCompare(b.date);
    });
}

function groupHistoryByDate(history) {
  return history.reduce((groups, entry) => {
    const existing = groups.find((group) => group.date === entry.date);
    if (existing) {
      existing.entries.push(entry);
      return groups;
    }
    return [...groups, { date: entry.date, entries: [entry] }];
  }, []);
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(items, seedValue) {
  const shuffled = [...items];
  let seed = hashString(seedValue) || 1;

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const swapIndex = seed % (index + 1);
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

function matchesConstraints(activity, constraints) {
  const selected = new Set(constraints);
  const hasTag = (tag) => activity.tags.includes(tag);
  const avoids = (tag) => activity.avoid.includes(tag);

  if ((selected.has('indoor') || selected.has('rainy')) && !hasTag('indoor')) {
    return false;
  }
  if (selected.has('limited-space') && !hasTag('limited-space')) {
    return false;
  }
  if (selected.has('low-mess') && !hasTag('low-mess')) {
    return false;
  }
  if (selected.has('language-support') && !hasTag('language-support')) {
    return false;
  }

  return !constraints.some((constraint) => avoids(constraint));
}

function getSuggestions(ageBand, constraints, seedValue) {
  const ageMatches = activities.filter((activity) => activity.ageBand === ageBand);
  const exactMatches = ageMatches.filter((activity) =>
    matchesConstraints(activity, constraints),
  );
  const source = exactMatches.length >= 3 ? exactMatches : ageMatches;

  return {
    items: seededShuffle(source, seedValue).slice(0, 5),
    exactMatch: exactMatches.length >= 3,
  };
}

function getConflictLabels(activity, constraints, language) {
  return constraintOptions
    .filter((option) => {
      if (option.id === 'indoor' || option.id === 'rainy') {
        return !activity.tags.includes('indoor');
      }
      if (
        option.id === 'limited-space' ||
        option.id === 'low-mess' ||
        option.id === 'language-support'
      ) {
        return !activity.tags.includes(option.id);
      }
      return activity.avoid.includes(option.id);
    })
    .filter((option) => constraints.includes(option.id))
    .map((option) => getConstraintCopy(option, language).label);
}

function getStarPoint(cx, cy, outer, inner) {
  const points = [];
  for (let index = 0; index < 10; index += 1) {
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    const radius = index % 2 === 0 ? outer : inner;
    points.push(
      `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`,
    );
  }
  return points.join(' ');
}

function starPosition(seedValue) {
  const seed = hashString(seedValue);
  return {
    x: 12 + (seed % 76),
    y: 16 + ((seed >> 8) % 66),
  };
}

function hasCompletedCategory(plan, categoryId) {
  return getCompletedActivities(plan).some(
    (activity) => activity.category === categoryId,
  );
}

function calculateCategoryStreaks(childId, selectedDate, plans) {
  return Object.keys(categories).reduce((streaks, categoryId) => {
    let count = 0;
    for (let offset = 0; offset > -31; offset -= 1) {
      const day = addDays(selectedDate, offset);
      const plan = getPlanFor(plans, childId, day);
      if (!hasCompletedCategory(plan, categoryId)) {
        break;
      }
      count += 1;
    }
    return { ...streaks, [categoryId]: count };
  }, {});
}

function calculateActivityStreak(childId, selectedDate, plans, activityId) {
  let count = 0;
  for (let offset = 0; offset > -31; offset -= 1) {
    const day = addDays(selectedDate, offset);
    const plan = getPlanFor(plans, childId, day);
    if (plan.records[activityId]?.status !== 'completed') {
      break;
    }
    count += 1;
  }
  return count;
}

function formatRating(value, t) {
  if (!value) {
    return t('rating.notRecorded');
  }
  return t(`rating.${value}`);
}

function App() {
  const [data, setData] = useState(loadStoredData);
  const [language, setLanguage] = useState(getInitialLanguage);
  const [selectedChildId, setSelectedChildId] = useState(
    () => loadStoredData().children[0]?.id ?? '',
  );
  const [selectedDate, setSelectedDate] = useState(todayString);
  const [isAddingChild, setIsAddingChild] = useState(false);
  const [storageWarning, setStorageWarning] = useState('');
  const t = useMemo(
    () => (key, values) => translate(language, key, values),
    [language],
  );

  const minDate = useMemo(() => toDateInputValue(addMonths(new Date(), -1)), []);
  const maxDate = useMemo(() => toDateInputValue(addMonths(new Date(), 1)), []);
  const selectedChild = data.children.find((child) => child.id === selectedChildId);
  const currentPlan = selectedChild
    ? getPlanFor(data.plans, selectedChild.id, selectedDate)
    : emptyPlan();
  const ageInfo = selectedChild
    ? calculateAge(selectedChild.birthday, selectedDate)
    : { isValid: false };

  const suggestionResult = useMemo(() => {
    if (!ageInfo.isValid || !selectedChild) {
      return { items: [], exactMatch: true };
    }

    return getSuggestions(
      ageInfo.ageBand,
      currentPlan.constraints,
      `${selectedChild.id}-${selectedDate}-${currentPlan.constraints.join('-')}`,
    );
  }, [ageInfo, currentPlan.constraints, selectedChild, selectedDate]);

  const selectedActivities = currentPlan.selectedActivityIds
    .map((id) => activityById[id])
    .filter(Boolean);
  const completedActivities = getCompletedActivities(currentPlan);
  const planStats = getPlanStats(currentPlan);
  const categoryStreaks =
    selectedChild && selectedDate
      ? calculateCategoryStreaks(selectedChild.id, selectedDate, data.plans)
      : {};
  const activityStreaks =
    selectedChild && selectedDate
      ? Object.fromEntries(
          selectedActivities.map((activity) => [
            activity.id,
            calculateActivityStreak(
              selectedChild.id,
              selectedDate,
              data.plans,
              activity.id,
            ),
          ]),
        )
      : {};
  const completedHistory = selectedChild
    ? getCompletedHistory(selectedChild.id, data.plans)
    : [];

  const weekDays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => addDays(selectedDate, index - 6)),
    [selectedDate],
  );

  useEffect(() => {
    if (!selectedChildId && data.children[0]) {
      setSelectedChildId(data.children[0].id);
    }
  }, [data.children, selectedChildId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageWarning('');
    } catch {
      setStorageWarning(t('storage.warning'));
    }
  }, [data, t]);

  useEffect(() => {
    document.documentElement.lang = getHtmlLang(language);
    document.title = t('app.title');
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Language can still be changed for the current session.
    }
  }, [language, t]);

  function saveChild(profile) {
    const newChild = {
      id: createId('child'),
      name: profile.name.trim(),
      birthday: profile.birthday,
      sex: profile.sex,
      height: profile.height.trim(),
      weight: profile.weight.trim(),
    };

    setData((previous) => ({
      ...previous,
      children: [...previous.children, newChild],
    }));
    setSelectedChildId(newChild.id);
    setIsAddingChild(false);
  }

  function updateCurrentPlan(updater) {
    if (!selectedChild) {
      return;
    }

    setData((previous) => {
      const key = planKey(selectedChild.id, selectedDate);
      const previousPlan = getPlanFor(previous.plans, selectedChild.id, selectedDate);
      const nextPlan = updater(previousPlan);
      return {
        ...previous,
        plans: {
          ...previous.plans,
          [key]: nextPlan,
        },
      };
    });
  }

  function toggleConstraint(constraintId) {
    updateCurrentPlan((previousPlan) => {
      const exists = previousPlan.constraints.includes(constraintId);
      return {
        ...previousPlan,
        constraints: exists
          ? previousPlan.constraints.filter((id) => id !== constraintId)
          : [...previousPlan.constraints, constraintId],
      };
    });
  }

  function toggleActivity(activityId) {
    updateCurrentPlan((previousPlan) => {
      const isSelected = previousPlan.selectedActivityIds.includes(activityId);
      if (!isSelected && previousPlan.selectedActivityIds.length >= 5) {
        return previousPlan;
      }

      const selectedActivityIds = isSelected
        ? previousPlan.selectedActivityIds.filter((id) => id !== activityId)
        : [...previousPlan.selectedActivityIds, activityId];

      const records = { ...previousPlan.records };
      if (isSelected) {
        delete records[activityId];
      } else {
        records[activityId] = records[activityId] ?? { status: 'planned' };
      }

      return {
        ...previousPlan,
        selectedActivityIds,
        records,
      };
    });
  }

  function updateRecord(activityId, patch) {
    updateCurrentPlan((previousPlan) => {
      const previousRecord = previousPlan.records[activityId] ?? {
        status: 'planned',
      };
      const status = patch.status ?? previousRecord.status;
      return {
        ...previousPlan,
        records: {
          ...previousPlan.records,
          [activityId]: {
            ...previousRecord,
            ...patch,
            status,
            completedAt:
              status === 'completed'
                ? previousRecord.completedAt ?? new Date().toISOString()
                : previousRecord.completedAt,
          },
        },
      };
    });
  }

  function replaceActivity(activityId) {
    if (!ageInfo.isValid || !selectedChild) {
      return;
    }

    const selectedIds = new Set(currentPlan.selectedActivityIds);
    const candidates = activities.filter(
      (activity) =>
        activity.ageBand === ageInfo.ageBand &&
        activity.id !== activityId &&
        !selectedIds.has(activity.id) &&
        matchesConstraints(activity, currentPlan.constraints),
    );
    const fallback = activities.filter(
      (activity) =>
        activity.ageBand === ageInfo.ageBand &&
        activity.id !== activityId &&
        !selectedIds.has(activity.id),
    );
    const [replacement] = seededShuffle(
      candidates.length ? candidates : fallback,
      `${activityId}-${selectedDate}-${Date.now()}`,
    );

    if (!replacement) {
      return;
    }

    updateCurrentPlan((previousPlan) => {
      const records = { ...previousPlan.records };
      delete records[activityId];
      records[replacement.id] = { status: 'planned' };

      return {
        ...previousPlan,
        selectedActivityIds: previousPlan.selectedActivityIds.map((id) =>
          id === activityId ? replacement.id : id,
        ),
        records,
        replacements: [
          ...previousPlan.replacements,
          {
            from: activityId,
            to: replacement.id,
            replacedAt: new Date().toISOString(),
          },
        ],
      };
    });
  }

  return (
    <div className="app-shell">
      <div className="sky-field" aria-hidden="true" />
      <header className="app-header">
        <div>
          <p className="eyebrow">{t('app.eyebrow')}</p>
          <h1>{t('app.title')}</h1>
        </div>
        <div className="header-actions">
          <label className="language-switch" htmlFor="language-select">
            <span>{t('language.label')}</span>
            <select
              id="language-select"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {languageOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <div className="header-badge">
            <span className="badge-star" aria-hidden="true" />
            <span>{t('app.badge')}</span>
          </div>
        </div>
      </header>

      <main className="app-layout">
        <section className="control-panel" aria-label={t('aria.setup')}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">{t('setup.eyebrow')}</p>
              <h2>{t('setup.title')}</h2>
            </div>
            {data.children.length > 0 && (
              <button
                className="ghost-button"
                type="button"
                onClick={() => setIsAddingChild((value) => !value)}
              >
                {isAddingChild ? t('setup.close') : t('setup.addChild')}
              </button>
            )}
          </div>

          {data.children.length === 0 || isAddingChild ? (
            <ChildForm onSubmit={saveChild} t={t} />
          ) : (
            <>
              <label className="field-label" htmlFor="child-select">
                {t('setup.child')}
              </label>
              <select
                id="child-select"
                value={selectedChildId}
                onChange={(event) => setSelectedChildId(event.target.value)}
              >
                {data.children.map((child) => (
                  <option key={child.id} value={child.id}>
                    {child.name}
                  </option>
                ))}
              </select>
            </>
          )}

          {selectedChild && !isAddingChild && (
            <>
              <label className="field-label" htmlFor="date-select">
                {t('setup.activityDate')}
              </label>
              <input
                id="date-select"
                type="date"
                value={selectedDate}
                min={minDate}
                max={maxDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />

              <div className="child-summary">
                <span>{selectedChild.name}</span>
                <strong>
                  {ageInfo.isValid
                    ? getAgeBandLabel(ageInfo.ageBand, ageInfo.label, language)
                    : t('setup.needsValidAge')}
                </strong>
              </div>

              {!ageInfo.isValid && (
                <p className="notice warning">
                  {t(ageInfo.reasonKey ?? 'age.invalidDate')}
                </p>
              )}
            </>
          )}

          {storageWarning && <p className="notice warning">{storageWarning}</p>}

          <p className="medical-note">
            {t('setup.medicalNote')}
          </p>
        </section>

        {selectedChild && ageInfo.isValid ? (
          <>
            <section className="planner-panel" aria-label={t('aria.planner')}>
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">{formatShortDate(selectedDate, language)}</p>
                  <h2>{t('planner.title')}</h2>
                </div>
                <ProgressRing value={planStats.percentage} t={t} />
              </div>

              <ConstraintPicker
                selected={currentPlan.constraints}
                onToggle={toggleConstraint}
                language={language}
                t={t}
              />

              {!suggestionResult.exactMatch && (
                <p className="notice">
                  {t('planner.filtersRelaxed')}
                </p>
              )}

              <div className="section-heading">
                <h3>{t('planner.suggestions')}</h3>
                <span>
                  {t('planner.selectedCount', {
                    count: currentPlan.selectedActivityIds.length,
                  })}
                </span>
              </div>

              <div className="suggestion-grid">
                {suggestionResult.items.map((activity) => (
                  <ActivitySuggestion
                    key={activity.id}
                    activity={activity}
                    language={language}
                    t={t}
                    selected={currentPlan.selectedActivityIds.includes(activity.id)}
                    disabled={
                      !currentPlan.selectedActivityIds.includes(activity.id) &&
                      currentPlan.selectedActivityIds.length >= 5
                    }
                    conflicts={getConflictLabels(
                      activity,
                      currentPlan.constraints,
                      language,
                    )}
                    onToggle={() => toggleActivity(activity.id)}
                  />
                ))}
              </div>

              <div className="section-heading">
                <h3>{t('planner.selectedTitle')}</h3>
                <span>
                  {t('planner.chooseRange', {
                    range:
                      currentPlan.selectedActivityIds.length < 3
                        ? t('planner.chooseThreeToFive')
                        : t('planner.chooseUpToFive'),
                  })}
                </span>
              </div>

              {selectedActivities.length > 0 && selectedActivities.length < 3 && (
                <p className="notice">
                  {t('planner.minimumNotice')}
                </p>
              )}

              {selectedActivities.length === 0 ? (
                <EmptyState title={t('empty.pickStars')} />
              ) : (
                <div className="selected-list">
                  {selectedActivities.map((activity) => (
                    <SelectedActivity
                      key={activity.id}
                      activity={activity}
                      record={currentPlan.records[activity.id] ?? { status: 'planned' }}
                      streak={activityStreaks[activity.id] ?? 0}
                      language={language}
                      t={t}
                      onRecord={(patch) => updateRecord(activity.id, patch)}
                      onRemove={() => toggleActivity(activity.id)}
                      onReplace={() => replaceActivity(activity.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            <aside className="sky-panel" aria-label={t('aria.skyPanel')}>
              <Constellation
                selectedDate={selectedDate}
                activities={completedActivities}
                records={currentPlan.records}
                language={language}
                t={t}
              />
              <StreakBoard
                plan={currentPlan}
                categoryStreaks={categoryStreaks}
                activityStreaks={activityStreaks}
                language={language}
                t={t}
              />
              <WeeklyReview
                childId={selectedChild.id}
                days={weekDays}
                plans={data.plans}
                selectedDate={selectedDate}
                onSelectDay={setSelectedDate}
                language={language}
                t={t}
              />
              <HistoryPanel
                history={completedHistory}
                onSelectDate={setSelectedDate}
                language={language}
                t={t}
              />
            </aside>
          </>
        ) : (
          <section className="planner-panel empty-planner">
            <EmptyState title={t('empty.createProfile')} />
          </section>
        )}
      </main>
    </div>
  );
}

function ChildForm({ onSubmit, t }) {
  const [profile, setProfile] = useState({
    name: '',
    birthday: '',
    sex: 'not-specified',
    height: '',
    weight: '',
  });

  const canSubmit = profile.name.trim() && profile.birthday;

  function updateField(field, value) {
    setProfile((previous) => ({ ...previous, [field]: value }));
  }

  return (
    <form
      className="child-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (canSubmit) {
          onSubmit(profile);
        }
      }}
    >
      <div className="form-grid">
        <div>
          <label className="field-label" htmlFor="child-name">
            {t('form.name')}
          </label>
          <input
            id="child-name"
            value={profile.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Mina"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="child-birthday">
            {t('form.birthday')}
          </label>
          <input
            id="child-birthday"
            type="date"
            value={profile.birthday}
            max={todayString()}
            onChange={(event) => updateField('birthday', event.target.value)}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="child-sex">
            {t('form.sex')}
          </label>
          <select
            id="child-sex"
            value={profile.sex}
            onChange={(event) => updateField('sex', event.target.value)}
          >
            <option value="not-specified">{t('form.sexNotSpecified')}</option>
            <option value="female">{t('form.sexFemale')}</option>
            <option value="male">{t('form.sexMale')}</option>
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="child-height">
            {t('form.height')}
          </label>
          <input
            id="child-height"
            value={profile.height}
            onChange={(event) => updateField('height', event.target.value)}
            placeholder={t('form.optional')}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="child-weight">
            {t('form.weight')}
          </label>
          <input
            id="child-weight"
            value={profile.weight}
            onChange={(event) => updateField('weight', event.target.value)}
            placeholder={t('form.optional')}
          />
        </div>
      </div>
      <button className="primary-button" type="submit" disabled={!canSubmit}>
        {t('form.saveChild')}
      </button>
    </form>
  );
}

function ConstraintPicker({ selected, onToggle, language, t }) {
  return (
    <div className="constraint-box">
      <div className="section-heading compact">
        <h3>{t('constraints.title')}</h3>
        <span>{selected.length || t('constraints.none')}</span>
      </div>
      <div className="constraint-grid">
        {constraintOptions.map((option) => {
          const localized = getConstraintCopy(option, language);
          return (
            <label
              key={option.id}
              className={`constraint-chip ${
                selected.includes(option.id) ? 'selected' : ''
              }`}
              title={localized.description}
            >
              <input
                type="checkbox"
                checked={selected.includes(option.id)}
                onChange={() => onToggle(option.id)}
              />
              <span>{localized.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function ActivitySuggestion({
  activity,
  language,
  t,
  selected,
  disabled,
  conflicts,
  onToggle,
}) {
  const localizedActivity = getActivityCopy(activity, language);
  const category = getCategory(activity.category, language);

  return (
    <article className={`activity-card ${selected ? 'selected' : ''}`}>
      <div className="activity-topline">
        <span
          className="category-dot"
          style={{ backgroundColor: category.color }}
          aria-hidden="true"
        />
        <span>{category.label}</span>
      </div>
      <h4>{localizedActivity.title}</h4>
      <p>{localizedActivity.description}</p>
      <div className="meta-row">
        <span>{formatDuration(localizedActivity.duration, language)}</span>
        <span>{localizedActivity.materials}</span>
      </div>
      {conflicts.length > 0 && (
        <p className="conflict-note">
          {t('activity.mayNotFit', { items: conflicts.join(', ') })}
        </p>
      )}
      <button
        className={selected ? 'secondary-button' : 'primary-button'}
        type="button"
        disabled={disabled}
        onClick={onToggle}
      >
        {selected ? t('activity.remove') : t('activity.select')}
      </button>
    </article>
  );
}

function SelectedActivity({
  activity,
  record,
  streak,
  language,
  t,
  onRecord,
  onRemove,
  onReplace,
}) {
  const localizedActivity = getActivityCopy(activity, language);
  const category = getCategory(activity.category, language);
  const status = record.status ?? 'planned';

  return (
    <article className="selected-activity">
      <div className="selected-header">
        <div>
          <div className="activity-topline">
            <span
              className="category-dot"
              style={{ backgroundColor: category.color }}
              aria-hidden="true"
            />
            <span>{category.label}</span>
          </div>
          <h4>{localizedActivity.title}</h4>
          {streak > 0 && (
            <span className={`streak-pill ${streak >= 3 ? 'warm' : ''}`}>
              {t('streaks.dayStreak', { count: streak })}
            </span>
          )}
        </div>
        <button className="icon-button" type="button" onClick={onRemove}>
          ×
        </button>
      </div>

      <p>{localizedActivity.safety}</p>

      <div
        className="status-row"
        role="group"
        aria-label={t('activity.statusLabel', { title: localizedActivity.title })}
      >
        {['planned', 'completed', 'skipped'].map((option) => (
          <button
            key={option}
            className={status === option ? 'status-button active' : 'status-button'}
            type="button"
            onClick={() => onRecord({ status: option })}
          >
            {t(`status.${option}`)}
          </button>
        ))}
      </div>

      {status === 'completed' && (
        <div className="rating-grid">
          <RatingControl
            label={t('rating.enjoyment')}
            value={record.enjoymentRating}
            onChange={(value) => onRecord({ enjoymentRating: value })}
            t={t}
          />
          <RatingControl
            label={t('rating.participation')}
            value={record.participationRating}
            onChange={(value) => onRecord({ participationRating: value })}
            t={t}
          />
        </div>
      )}

      <label className="field-label" htmlFor={`${activity.id}-notes`}>
        {t('record.notes')}
      </label>
      <textarea
        id={`${activity.id}-notes`}
        value={record.caregiverNotes ?? ''}
        onChange={(event) => onRecord({ caregiverNotes: event.target.value })}
        placeholder={t('record.notesPlaceholder')}
      />

      <button className="ghost-button" type="button" onClick={onReplace}>
        {t('activity.replace')}
      </button>
    </article>
  );
}

function RatingControl({ label, value, onChange, t }) {
  const options = [
    { value: 'low', label: t('rating.low') },
    { value: 'steady', label: t('rating.steady') },
    { value: 'high', label: t('rating.high') },
  ];

  return (
    <div>
      <span className="rating-label">{label}</span>
      <div className="rating-row">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={value === option.value ? 'rating active' : 'rating'}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProgressRing({ value, t }) {
  return (
    <div
      className="progress-ring"
      style={{ '--progress': `${value * 3.6}deg` }}
      aria-label={t('progress.aria', { value })}
      role="img"
    >
      <span>{value}%</span>
    </div>
  );
}

function Constellation({
  selectedDate,
  activities: completedActivities,
  records,
  language,
  t,
}) {
  const [activeStarId, setActiveStarId] = useState('');
  const stars = completedActivities.map((activity, index) => {
    const localizedActivity = getActivityCopy(activity, language);
    const category = getCategory(activity.category, language);
    const position = starPosition(`${selectedDate}-${activity.id}-${index}`);
    return {
      ...activity,
      localizedTitle: localizedActivity.title,
      localizedCategory: category.label,
      ...position,
      color: category.color,
      record: records[activity.id],
    };
  });
  const activeStar = stars.find((star) => star.id === activeStarId);
  const activeCategories = Object.entries(categories).filter(([categoryId]) =>
    stars.some((star) => star.category === categoryId),
  );

  return (
    <section className="constellation-panel">
      <div className="section-heading">
        <h2>{t('constellation.title')}</h2>
        <span>{t('constellation.starCount', { count: stars.length })}</span>
      </div>
      <div
        className="constellation-wrap"
        onMouseLeave={() => setActiveStarId('')}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setActiveStarId('');
          }
        }}
      >
        <svg viewBox="0 0 100 100" className="constellation" role="img">
          <title>
            {t('constellation.svgTitle', {
              date: formatShortDate(selectedDate, language),
            })}
          </title>
          <defs>
            <radialGradient id="skyGlow" cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#2f9fe8" />
              <stop offset="58%" stopColor="#1375bd" />
              <stop offset="100%" stopColor="#17325f" />
            </radialGradient>
            <filter id="starGlow">
              <feGaussianBlur stdDeviation="0.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="100" height="100" rx="5" fill="url(#skyGlow)" />
          {Array.from({ length: 34 }, (_, index) => {
            const point = starPosition(`background-${index}`);
            return (
              <circle
                key={index}
                className={index % 4 === 0 ? 'twinkle-star' : ''}
                cx={point.x}
                cy={point.y}
                r={index % 5 === 0 ? 0.55 : 0.32}
                fill="#ffffff"
                opacity={index % 3 === 0 ? 0.8 : 0.45}
              />
            );
          })}
          {stars.map((star, index) => {
            const next = stars[index + 1];
            if (!next) {
              return null;
            }
            return (
              <line
                key={`${star.id}-${next.id}`}
                x1={star.x}
                y1={star.y}
                x2={next.x}
                y2={next.y}
                stroke="#dff6ff"
                strokeWidth="0.35"
                strokeDasharray="1 1.4"
                opacity="0.7"
              />
            );
          })}
          {stars.map((star) => (
            <g
              key={star.id}
              className="interactive-star"
              filter="url(#starGlow)"
              tabIndex="0"
              role="button"
              aria-label={t('tooltip.starAria', {
                title: star.localizedTitle,
                category: star.localizedCategory,
              })}
              onMouseEnter={() => setActiveStarId(star.id)}
              onFocus={() => setActiveStarId(star.id)}
            >
              <title>
                {star.localizedTitle} - {star.localizedCategory}
              </title>
              <polygon
                points={getStarPoint(star.x, star.y, 3.7, 1.65)}
                fill={star.color}
                stroke="#ffffff"
                strokeWidth="0.45"
              />
            </g>
          ))}
        </svg>
        {activeStar && (
          <div
            className="star-tooltip"
            style={{
              left: `${activeStar.x}%`,
              top: `${activeStar.y}%`,
            }}
          >
            <strong>{activeStar.localizedTitle}</strong>
            <span>{formatShortDate(selectedDate, language)}</span>
            <span>{activeStar.localizedCategory}</span>
            <span>
              {t('tooltip.enjoyment', {
                value: formatRating(activeStar.record?.enjoymentRating, t),
              })}
            </span>
            <span>
              {t('tooltip.participation', {
                value: formatRating(activeStar.record?.participationRating, t),
              })}
            </span>
          </div>
        )}
      </div>
      {stars.length === 0 && (
        <p className="constellation-empty">
          {t('constellation.empty')}
        </p>
      )}
      {activeCategories.length > 0 && (
        <div className="legend-row" aria-label={t('constellation.legendAria')}>
          {activeCategories.map(([categoryId, category]) => (
            <span key={categoryId}>
              <i style={{ backgroundColor: category.color }} />
              {getCategory(categoryId, language).label}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

function StreakBoard({ plan, categoryStreaks, activityStreaks, language, t }) {
  const rows = Object.entries(categories)
    .map(([categoryId, category]) => {
      const selected = plan.selectedActivityIds
        .map((id) => activityById[id])
        .filter((activity) => activity?.category === categoryId);
      const completed = selected.filter(
        (activity) => plan.records[activity.id]?.status === 'completed',
      );
      return {
        categoryId,
        category: getCategory(categoryId, language),
        selected: selected.length,
        completed: completed.length,
        streak: categoryStreaks[categoryId] ?? 0,
      };
    })
    .filter((row) => row.selected > 0 || row.streak > 0);

  const longestActivity = Object.entries(activityStreaks)
    .map(([activityId, streak]) => ({
      activity: activityById[activityId],
      streak,
    }))
    .filter((item) => item.activity && item.streak > 0)
    .sort((a, b) => b.streak - a.streak)[0];

  return (
    <section className="streak-panel">
      <div className="section-heading">
        <h2>{t('streaks.title')}</h2>
        <span>
          {longestActivity
            ? t('streaks.days', { count: longestActivity.streak })
            : t('streaks.newDay')}
        </span>
      </div>

      {longestActivity && (
        <div className="streak-hero">
          <span
            className="category-dot"
            style={{
              backgroundColor: getCategory(
                longestActivity.activity.category,
                language,
              ).color,
            }}
            aria-hidden="true"
          />
          <div>
            <strong>{getActivityCopy(longestActivity.activity, language).title}</strong>
            <small>
              {t('streaks.activityStreak', { count: longestActivity.streak })}
            </small>
          </div>
        </div>
      )}

      {rows.length === 0 ? (
        <p className="constellation-empty">
          {t('streaks.empty')}
        </p>
      ) : (
        <div className="streak-list">
          {rows.map((row) => (
            <div className="streak-row" key={row.categoryId}>
              <div>
                <span
                  className="category-dot"
                  style={{ backgroundColor: row.category.color }}
                  aria-hidden="true"
                />
                <strong>{row.category.label}</strong>
              </div>
              <span>{t('streaks.todayCount', row)}</span>
              <b>{t('streaks.dayAbbrev', { count: row.streak })}</b>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function MiniConstellation({ dateValue, completedActivities }) {
  const stars = completedActivities.map((activity, index) => ({
    ...activity,
    ...starPosition(`mini-${dateValue}-${activity.id}-${index}`),
    color: categories[activity.category].color,
  }));

  return (
    <svg viewBox="0 0 100 70" className="mini-constellation" aria-hidden="true">
      <rect width="100" height="70" rx="8" fill="#1b5d95" />
      {Array.from({ length: 10 }, (_, index) => {
        const point = starPosition(`mini-bg-${dateValue}-${index}`);
        return (
          <circle
            key={index}
            cx={point.x}
            cy={(point.y / 100) * 70}
            r="0.8"
            fill="#ffffff"
            opacity="0.55"
          />
        );
      })}
      {stars.map((star, index) => {
        const next = stars[index + 1];
        if (!next) {
          return null;
        }
        return (
          <line
            key={`${star.id}-${next.id}`}
            x1={star.x}
            y1={(star.y / 100) * 70}
            x2={next.x}
            y2={(next.y / 100) * 70}
            stroke="#dff6ff"
            strokeWidth="0.7"
            opacity="0.65"
          />
        );
      })}
      {stars.map((star) => (
        <polygon
          key={star.id}
          points={getStarPoint(star.x, (star.y / 100) * 70, 3.1, 1.3)}
          fill={star.color}
          stroke="#ffffff"
          strokeWidth="0.45"
        />
      ))}
    </svg>
  );
}

function WeeklyReview({
  childId,
  days,
  plans,
  selectedDate,
  onSelectDay,
  language,
  t,
}) {
  return (
    <section className="weekly-panel">
      <div className="section-heading">
        <h2>{t('weekly.title')}</h2>
        <span>{t('weekly.range')}</span>
      </div>
      <div className="week-grid">
        {days.map((day) => {
          const plan = getPlanFor(plans, childId, day);
          const stats = getPlanStats(plan);
          const completedActivities = getCompletedActivities(plan);
          return (
            <button
              className={`day-card ${day === selectedDate ? 'active' : ''}`}
              key={day}
              type="button"
              onClick={() => onSelectDay(day)}
            >
              <MiniConstellation
                dateValue={day}
                completedActivities={completedActivities}
              />
              <strong>{formatShortDate(day, language)}</strong>
              <small>
                {t('weekly.completeCount', {
                  completed: stats.completed,
                  selected: stats.selected || 0,
                })}
              </small>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function HistoryPanel({ history, onSelectDate, language, t }) {
  const [activeEntryId, setActiveEntryId] = useState('');
  const groupedHistory = groupHistoryByDate(history)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  const categoryCounts = Object.entries(categories)
    .map(([categoryId, category]) => ({
      categoryId,
      category: getCategory(categoryId, language),
      count: history.filter((entry) => entry.activity.category === categoryId).length,
    }))
    .filter((item) => item.count > 0);

  const stars = history.map((entry, index) => {
    const localizedActivity = getActivityCopy(entry.activity, language);
    const category = getCategory(entry.activity.category, language);
    const position = starPosition(`history-${entry.date}-${entry.activity.id}-${index}`);
    return {
      ...entry,
      localizedTitle: localizedActivity.title,
      localizedCategory: category.label,
      ...position,
      color: category.color,
    };
  });
  const activeStar = stars.find((star) => star.id === activeEntryId);

  return (
    <section className="history-panel">
      <div className="section-heading">
        <h2>{t('history.title')}</h2>
        <span>{t('history.completedCount', { count: history.length })}</span>
      </div>

      <div
        className="history-sky-wrap"
        onMouseLeave={() => setActiveEntryId('')}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setActiveEntryId('');
          }
        }}
      >
        <svg viewBox="0 0 120 84" className="history-sky" role="img">
          <title>{t('history.svgTitle')}</title>
          <defs>
            <radialGradient id="historyGlow" cx="50%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#1d75c5" />
              <stop offset="100%" stopColor="#172a57" />
            </radialGradient>
          </defs>
          <rect width="120" height="84" rx="7" fill="url(#historyGlow)" />
          {Array.from({ length: 42 }, (_, index) => {
            const point = starPosition(`history-bg-${index}`);
            return (
              <circle
                key={index}
                cx={(point.x / 100) * 120}
                cy={(point.y / 100) * 84}
                r={index % 7 === 0 ? 0.8 : 0.42}
                fill="#ffffff"
                opacity={index % 4 === 0 ? 0.8 : 0.48}
              />
            );
          })}
          {stars.map((star, index) => {
            const next = stars[index + 1];
            if (!next) {
              return null;
            }
            return (
              <line
                key={`${star.id}-${next.id}`}
                x1={(star.x / 100) * 120}
                y1={(star.y / 100) * 84}
                x2={(next.x / 100) * 120}
                y2={(next.y / 100) * 84}
                stroke="#dff6ff"
                strokeWidth="0.35"
                strokeDasharray="1 1.5"
                opacity="0.52"
              />
            );
          })}
          {stars.map((star) => (
            <g
              key={star.id}
              className="interactive-star"
              tabIndex="0"
              role="button"
              aria-label={t('tooltip.historyStarAria', {
                title: star.localizedTitle,
                date: formatShortDate(star.date, language),
              })}
              onMouseEnter={() => setActiveEntryId(star.id)}
              onFocus={() => setActiveEntryId(star.id)}
            >
              <title>
                {star.localizedTitle} - {formatShortDate(star.date, language)}
              </title>
              <polygon
                points={getStarPoint(
                  (star.x / 100) * 120,
                  (star.y / 100) * 84,
                  2.8,
                  1.18,
                )}
                fill={star.color}
                stroke="#ffffff"
                strokeWidth="0.42"
              />
            </g>
          ))}
        </svg>

        {activeStar && (
          <div
            className="star-tooltip"
            style={{
              left: `${activeStar.x}%`,
              top: `${activeStar.y}%`,
            }}
          >
            <strong>{activeStar.localizedTitle}</strong>
            <span>{formatShortDate(activeStar.date, language)}</span>
            <span>{activeStar.localizedCategory}</span>
            <span>
              {t('tooltip.enjoyment', {
                value: formatRating(activeStar.record.enjoymentRating, t),
              })}
            </span>
            <span>
              {t('tooltip.participation', {
                value: formatRating(activeStar.record.participationRating, t),
              })}
            </span>
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <p className="constellation-empty">
          {t('history.empty')}
        </p>
      ) : (
        <>
          <div className="history-summary">
            {categoryCounts.map((item) => (
              <span key={item.categoryId}>
                <i style={{ backgroundColor: item.category.color }} />
                {t('history.summary', {
                  label: item.category.label,
                  count: item.count,
                })}
              </span>
            ))}
          </div>

          <div className="history-list">
            {groupedHistory.map((group) => (
              <article className="history-day" key={group.date}>
                <button
                  className="history-date-button"
                  type="button"
                  onClick={() => onSelectDate(group.date)}
                >
                  {formatShortDate(group.date, language)}
                  <span>
                    {t('history.dateCompleted', { count: group.entries.length })}
                  </span>
                </button>
                <div className="history-records">
                  {group.entries.map((entry) => {
                    const localizedActivity = getActivityCopy(entry.activity, language);
                    const category = getCategory(entry.activity.category, language);
                    return (
                      <div className="history-record" key={entry.id}>
                        <span
                          className="category-dot"
                          style={{
                            backgroundColor: category.color,
                          }}
                          aria-hidden="true"
                        />
                        <div>
                          <strong>{localizedActivity.title}</strong>
                          <small>
                            {t('history.recordMeta', {
                              category: category.label,
                              enjoyment: formatRating(
                                entry.record.enjoymentRating,
                                t,
                              ),
                              participation: formatRating(
                                entry.record.participationRating,
                                t,
                              ),
                            })}
                          </small>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function EmptyState({ title }) {
  return (
    <div className="empty-state">
      <span className="empty-star" aria-hidden="true" />
      <p>{title}</p>
    </div>
  );
}

export default App;
