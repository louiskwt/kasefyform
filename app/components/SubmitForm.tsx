import { useEffect, useMemo, useRef, useState } from "react";
import { Form, useNavigation } from "react-router";
import { copy } from "../copy/zh-HK";
import {
  CONTACT_INFO_TYPES,
  GENDERS,
  DISTRICT_BULK,
  DISTRICT_GROUPS,
  DISTRICTS,
  LEVEL_BULK,
  LEVEL_GROUPS,
  LEVEL_TYPES,
  LISTING_TYPES,
  MODE_GROUPS,
  MODES,
  SUBJECT_TYPES,
  allowedSubjectValues,
  formatAvailabilitySummary,
  formatDurationMinutes,
  formatHourlyFee,
  subjectGroupsForLevels,
  type AvailabilitySlot,
  type ListingType,
  levelsNeedOther,
  subjectsNeedOther,
} from "../models/listing";
import { GroupedMultiSelect, type OptionGroup } from "./GroupedMultiSelect";
import { WeeklyAvailabilityPicker } from "./WeeklyAvailabilityPicker";
import { ListingRow } from "./ListingRow";
import { IconCheck } from "./icons";

const STEPS = ["identity", "course", "logistics", "details", "preview"] as const;
type Step = (typeof STEPS)[number];

type FieldErrors = Record<string, string[] | undefined>;

export function SubmitForm({
  siteKey,
  errors,
  ok,
}: {
  siteKey: string;
  errors?: FieldErrors;
  ok?: boolean;
}) {
  const navigation = useNavigation();
  const [step, setStep] = useState<Step>("identity");
  const [type, setType] = useState<ListingType>("student");
  const [title, setTitle] = useState("");
  const [subjects, setSubjects] = useState<(typeof SUBJECT_TYPES)[number][]>([]);
  const [otherSubjects, setOtherSubjects] = useState("");
  const [levels, setLevels] = useState<(typeof LEVEL_TYPES)[number][]>([]);
  const [otherLevels, setOtherLevels] = useState("");
  const [modes, setModes] = useState<(typeof MODES)[number][]>([]);
  const [districts, setDistricts] = useState<(typeof DISTRICTS)[number][]>([]);
  const [location, setLocation] = useState("");
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);
  const [budget, setBudget] = useState("");
  const [rate, setRate] = useState("");
  const [durationHours, setDurationHours] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [description, setDescription] = useState("");
  const [contactType, setContactType] = useState<(typeof CONTACT_INFO_TYPES)[number]>("WhatsApp");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState<"" | (typeof GENDERS)[number]>("");
  const [localError, setLocalError] = useState<string | null>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const consentDialogRef = useRef<HTMLDialogElement>(null);
  const isStudent = type === "student";
  const stepIndex = STEPS.indexOf(step);
  const submitting = navigation.state !== "idle";
  const showOtherSubjects = subjectsNeedOther(subjects);
  const showOtherLevels = levelsNeedOther(levels);
  const weekdayLabel = (day: string) => copy.form.weekdays[day] ?? day;
  const titlePresets = isStudent ? copy.form.fields.titlePresetsStudent : copy.form.fields.titlePresetsTutor;
  const descriptionPresets = isStudent
    ? copy.form.fields.descriptionPresetsStudent
    : copy.form.fields.descriptionPresetsTutor;
  const levelLabel = isStudent ? copy.form.fields.level : copy.form.fields.levelTutor;
  const subjectGroups = useMemo(() => subjectGroupsForLevels(levels), [levels]);
  const canPickSubjects = levels.length > 0;

  const levelGroups = useMemo((): OptionGroup<(typeof LEVEL_TYPES)[number]>[] => {
    if (isStudent) return [...LEVEL_GROUPS];
    const bulk: Record<string, { label: string; value: (typeof LEVEL_TYPES)[number] }> = {
      小學: { label: copy.form.fields.groupSelect.primaryLevels, value: LEVEL_BULK.primary },
      初中: { label: copy.form.fields.groupSelect.juniorLevels, value: LEVEL_BULK.junior },
      高中: { label: copy.form.fields.groupSelect.seniorLevels, value: LEVEL_BULK.senior },
    };
    return LEVEL_GROUPS.map((group) => {
      const entry = bulk[group.label];
      if (!entry) return { ...group };
      return {
        ...group,
        selectAllLabel: entry.label,
        selectAllValue: entry.value,
      };
    });
  }, [isStudent]);

  const districtGroups = useMemo((): OptionGroup<(typeof DISTRICTS)[number]>[] => {
    const bulk: Record<string, { label: string; value: (typeof DISTRICTS)[number] }> = {
      香港島: { label: copy.form.fields.groupSelect.hongKongIsland, value: DISTRICT_BULK.hongKongIsland },
      九龍: { label: copy.form.fields.groupSelect.kowloon, value: DISTRICT_BULK.kowloon },
      新界: { label: copy.form.fields.groupSelect.newTerritories, value: DISTRICT_BULK.newTerritories },
    };
    return DISTRICT_GROUPS.map((group) => {
      const entry = bulk[group.label]!;
      return {
        ...group,
        selectAllLabel: entry.label,
        selectAllValue: entry.value,
      };
    });
  }, []);

  useEffect(() => {
    const allowed = allowedSubjectValues(levels);
    if (allowed.size === 0) {
      setSubjects([]);
      return;
    }
    setSubjects((prev) => prev.filter((s) => allowed.has(s)));
  }, [levels]);

  useEffect(() => {
    if (step !== "preview") return;
    const scriptId = "cf-turnstile-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      document.head.appendChild(script);
    }

    let cancelled = false;
    const render = () => {
      if (cancelled || !widgetRef.current || !window.turnstile) return;
      if (widgetId.current) window.turnstile.remove(widgetId.current);
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        action: "submit",
      });
    };

    const timer = window.setInterval(() => {
      if (window.turnstile) {
        window.clearInterval(timer);
        render();
      }
    }, 50);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [siteKey, step]);

  if (ok) {
    return (
      <section className="success">
        <span className="success-mark"><IconCheck /></span>
        <h1>{copy.form.successTitle}</h1>
        <p className="lede">{copy.form.successBody}</p>
        <a className="btn-primary" href="/">{copy.form.successBack}</a>
      </section>
    );
  }

  function goNext() {
    const message = validateStep(step, {
      title,
      subjects,
      otherSubjects,
      levels,
      otherLevels,
      modes,
      districts,
      availability,
      budget,
      rate,
      durationHours,
      durationMinutes,
      contact,
      gender,
      isStudent,
    });
    if (message) {
      setLocalError(message);
      return;
    }
    setLocalError(null);
    const next = STEPS[Math.min(stepIndex + 1, STEPS.length - 1)];
    setStep(next);
  }

  function openConsentDialog() {
    const message = validateStep("preview", {
      title,
      subjects,
      otherSubjects,
      levels,
      otherLevels,
      modes,
      districts,
      availability,
      budget,
      rate,
      durationHours,
      durationMinutes,
      contact,
      gender,
      isStudent,
    });
    if (message) {
      setLocalError(message);
      return;
    }
    setLocalError(null);
    consentDialogRef.current?.showModal();
  }

  function confirmConsentAndSubmit() {
    consentDialogRef.current?.close();
    formRef.current?.requestSubmit();
  }

  const formError = errors?.form?.[0] ?? errors?.["cf-turnstile-response"]?.[0];
  const shownError = localError
    ?? formError
    ?? (errors ? Object.values(errors).flat().filter(Boolean)[0] : undefined);

  const contactPlaceholder = {
    WhatsApp: copy.form.fields.contactPhWhatsApp,
    Instagram: copy.form.fields.contactPhInstagram,
    Threads: copy.form.fields.contactPhThreads,
    WeChat: copy.form.fields.contactPhWeChat,
  }[contactType];

  return (
    <Form ref={formRef} className="wizard" method="post">
      <MotionHidden step={step} name="subject" values={subjects} activeStep="course" />
      <MotionHidden step={step} name="level" values={levels} activeStep="course" />
      <MotionHidden step={step} name="mode" values={modes} activeStep="course" />
      <MotionHidden step={step} name="district" values={districts} activeStep="logistics" />
      {step !== "logistics" ? (
        <input type="hidden" name="availability" value={JSON.stringify(availability)} />
      ) : null}

      <div className="wizard-copy">
        <div className="progress">
          <span className="progress-label">{copy.form.stepOf(stepIndex + 1, STEPS.length)} · {copy.form.steps[step]}</span>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }} />
          </div>
        </div>
        <h1 className="step-title">{copy.form.titles[step]}</h1>
        <p className="lede">{ledeForStep(step, isStudent)}</p>
      </div>

      <div className="wizard-panel">
        <input type="hidden" name="type" value={type} />
        <input type="hidden" name="gender" value={gender} />
        <label className="hp">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>

        {step === "identity" ? (
          <div className="choices">
            <button
              type="button"
              className="choice"
              aria-pressed={isStudent}
              onClick={() => setType("student")}
            >
              <strong>{copy.form.studentCta}</strong>
              <span>{copy.form.studentHint}</span>
            </button>
            <button
              type="button"
              className="choice"
              aria-pressed={!isStudent}
              onClick={() => setType(type === "student" ? "part-time tutor" : type)}
            >
              <strong>{copy.form.tutorCta}</strong>
              <span>{copy.form.tutorHint}</span>
            </button>
            {isStudent ? null : (
              <label>
                {copy.form.tutorKind}
                <select
                  value={type}
                  onChange={(event) => setType(event.target.value as ListingType)}
                >
                  {LISTING_TYPES.filter((value) => value !== "student").map((value) => (
                    <option key={value} value={value}>{copy.listingType[value]}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
        ) : null}

        {step === "course" ? (
          <div className="fields">
            <label>
              {copy.form.fields.title}
              <input
                name="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                minLength={3}
                maxLength={120}
                placeholder={isStudent ? copy.form.fields.titleStudentPh : copy.form.fields.titleTutorPh}
              />
              <PresetChips presets={titlePresets} ariaLabel={copy.form.fields.title} onPick={setTitle} />
            </label>
            <GroupedMultiSelect
              label={levelLabel}
              groups={levelGroups}
              value={levels}
              onChange={setLevels}
              single={isStudent}
              name="level"
              placeholder={copy.form.fields.selectPlaceholder}
            />
            {canPickSubjects ? (
              <GroupedMultiSelect
                label={copy.form.fields.subject}
                groups={subjectGroups}
                value={subjects}
                onChange={setSubjects}
                name="subject"
                placeholder={copy.form.fields.selectPlaceholder}
              />
            ) : (
              <p className="field-hint">{copy.form.fields.pickLevelFirst}</p>
            )}
            {showOtherSubjects ? (
              <label>
                {copy.form.fields.otherSubjects}
                <input
                  name="other_subjects"
                  value={otherSubjects}
                  onChange={(event) => setOtherSubjects(event.target.value)}
                  maxLength={50}
                  placeholder={copy.form.fields.otherSubjectsPh}
                />
              </label>
            ) : (
              <input type="hidden" name="other_subjects" value={otherSubjects} />
            )}
            {showOtherLevels ? (
              <label>
                {copy.form.fields.otherLevels}
                <input
                  name="other_levels"
                  value={otherLevels}
                  onChange={(event) => setOtherLevels(event.target.value)}
                  maxLength={50}
                  placeholder={copy.form.fields.otherLevelsPh}
                />
              </label>
            ) : (
              <input type="hidden" name="other_levels" value={otherLevels} />
            )}
            <GroupedMultiSelect
              label={copy.form.fields.mode}
              groups={MODE_GROUPS}
              value={modes}
              onChange={setModes}
              name="mode"
              placeholder={copy.form.fields.selectPlaceholder}
            />
          </div>
        ) : (
          <>
            <input type="hidden" name="title" value={title} />
            <input type="hidden" name="other_subjects" value={otherSubjects} />
            <input type="hidden" name="other_levels" value={otherLevels} />
          </>
        )}

        {step === "logistics" ? (
          <div className="fields">
            <GroupedMultiSelect
              label={copy.form.fields.district}
              groups={districtGroups}
              value={districts}
              onChange={setDistricts}
              name="district"
              placeholder={copy.form.fields.selectPlaceholder}
            />
            <label>
              {copy.form.fields.location}
              <input
                name="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                maxLength={80}
                placeholder={copy.form.fields.locationPh}
              />
            </label>
            <WeeklyAvailabilityPicker
              value={availability}
              onChange={setAvailability}
              hiddenName="availability"
            />
            {isStudent ? (
              <label>
                {copy.form.fields.budget}
                <input
                  name="budget"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  required
                  maxLength={50}
                  placeholder={copy.form.fields.budgetPh}
                />
              </label>
            ) : (
              <label>
                {copy.form.fields.rate}
                <input
                  name="rate"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  required
                  maxLength={50}
                  placeholder={copy.form.fields.ratePh}
                />
              </label>
            )}
            <fieldset className="duration-fields">
              <legend className="duration-legend">{copy.form.fields.duration}</legend>
              <div className="duration-inputs">
                <label>
                  {copy.form.fields.durationHours}
                  <input
                    name="duration_hours"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={12}
                    value={durationHours}
                    onChange={(event) => setDurationHours(event.target.value)}
                    required
                    placeholder="0"
                  />
                </label>
                <label>
                  {copy.form.fields.durationMinutes}
                  <input
                    name="duration_minutes"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={59}
                    value={durationMinutes}
                    onChange={(event) => setDurationMinutes(event.target.value)}
                    required
                    placeholder="0"
                  />
                </label>
              </div>
            </fieldset>
          </div>
        ) : (
          <>
            <input type="hidden" name="location" value={location} />
            <input type="hidden" name="budget" value={budget} />
            <input type="hidden" name="rate" value={rate} />
            <input type="hidden" name="duration_hours" value={durationHours} />
            <input type="hidden" name="duration_minutes" value={durationMinutes} />
          </>
        )}

        {step === "details" ? (
          <label>
            {copy.form.fields.description}
            <textarea
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={2000}
            />
            <PresetChips presets={descriptionPresets} ariaLabel={copy.form.fields.description} onPick={setDescription} />
          </label>
        ) : (
          <input type="hidden" name="description" value={description} />
        )}

        {step === "preview" ? (
          <div className="fields">
            <div className="preview-block">
              <p className="preview-label">{copy.form.previewCard}</p>
              <ListingRow
                listing={{
                  type,
                  gender,
                  title,
                  subject: subjects.join(" · "),
                  level: levels.join(" · "),
                  district: districts.join(" · "),
                  rate,
                  budget,
                  durationMinutes: Math.max(0, parseInt(durationHours, 10) || 0) * 60
                    + Math.max(0, parseInt(durationMinutes, 10) || 0),
                }}
              />
            </div>
            <div className="recap">
              <Recap title={copy.form.steps.identity} onEdit={() => setStep("identity")}>
                <dd>
                  {isStudent ? copy.form.studentCta : copy.listingType[type]}
                  {gender
                    ? ` · ${gender === "男"
                      ? (isStudent ? copy.form.fields.genderMaleStudent : copy.form.fields.genderMaleTutor)
                      : (isStudent ? copy.form.fields.genderFemaleStudent : copy.form.fields.genderFemaleTutor)}`
                    : ""}
                </dd>
              </Recap>
              <Recap title={copy.form.steps.course} onEdit={() => setStep("course")}>
                <Item label={copy.form.fields.title} value={title} />
                <Item label={levelLabel} value={levels.join("、")} />
                {showOtherLevels ? <Item label={copy.form.fields.otherLevels} value={otherLevels} /> : null}
                <Item label={copy.form.fields.subject} value={subjects.join("、")} />
                {showOtherSubjects ? <Item label={copy.form.fields.otherSubjects} value={otherSubjects} /> : null}
                <Item label={copy.form.fields.mode} value={modes.join("、")} />
              </Recap>
              <Recap title={copy.form.steps.logistics} onEdit={() => setStep("logistics")}>
                <Item label={copy.form.fields.district} value={districts.join("、")} />
                <Item label={copy.form.fields.location} value={location} />
                <Item
                  label={copy.form.fields.schedule}
                  value={formatAvailabilitySummary(availability, weekdayLabel)}
                />
                <Item
                  label={isStudent ? copy.form.fields.budget : copy.form.fields.rate}
                  value={formatHourlyFee(isStudent ? budget : rate)}
                />
                <Item
                  label={copy.form.fields.duration}
                  value={formatDurationMinutes(
                    Math.max(0, parseInt(durationHours, 10) || 0) * 60
                      + Math.max(0, parseInt(durationMinutes, 10) || 0),
                  )}
                />
              </Recap>
              <Recap title={copy.form.steps.details} onEdit={() => setStep("details")}>
                <dd>{description || "—"}</dd>
              </Recap>
            </div>
            <div className="contact-row">
              <div className="gender-field">
                <span id="gender-label" className="gender-label">{copy.form.fields.gender}</span>
                <div className="chips" role="group" aria-labelledby="gender-label">
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={gender === "男"}
                    onClick={() => setGender("男")}
                  >
                    {isStudent ? copy.form.fields.genderMaleStudent : copy.form.fields.genderMaleTutor}
                  </button>
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={gender === "女"}
                    onClick={() => setGender("女")}
                  >
                    {isStudent ? copy.form.fields.genderFemaleStudent : copy.form.fields.genderFemaleTutor}
                  </button>
                </div>
              </div>
              <label>
                {copy.form.fields.contactType}
                <select
                  name="contact_info_type"
                  value={contactType}
                  onChange={(event) => setContactType(event.target.value as typeof contactType)}
                  required
                >
                  {CONTACT_INFO_TYPES.map((value) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
              </label>
              <label>
                {copy.form.fields.contact}
                <input
                  name="contact_info"
                  value={contact}
                  onChange={(event) => setContact(event.target.value)}
                  required
                  minLength={5}
                  maxLength={100}
                  placeholder={contactPlaceholder}
                />
                <span className="contact-public-subtag" role="note">
                  {isStudent
                    ? copy.form.fields.contactPublicWarningStudent
                    : copy.form.fields.contactPublicWarningTutor}
                </span>
              </label>
            </div>
            <div ref={widgetRef} />
          </div>
        ) : (
          <>
            <input type="hidden" name="contact_info" value={contact} />
            <input type="hidden" name="contact_info_type" value={contactType} />
          </>
        )}

        {shownError ? <p className="error">{shownError}</p> : null}

        <div className="wizard-nav">
          {stepIndex === 0 ? (
            <span />
          ) : (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setLocalError(null);
                setStep(STEPS[stepIndex - 1]);
              }}
            >
              {copy.form.back}
            </button>
          )}
          {step === "preview" ? (
            <button type="button" className="btn-primary" disabled={submitting} onClick={openConsentDialog}>
              {submitting ? copy.form.submitting : copy.form.submit}
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={goNext}>
              {copy.form.continue}
            </button>
          )}
        </div>
      </div>

      <dialog
        ref={consentDialogRef}
        className="consent-dialog"
        aria-labelledby="consent-dialog-title"
      >
        <form method="dialog" className="consent-dialog-inner">
          <h2 id="consent-dialog-title" className="consent-dialog-title">
            {copy.form.consent.title}
          </h2>
          <p className="consent-dialog-body">
            {isStudent ? copy.form.consent.bodyStudent : copy.form.consent.bodyTutor}
          </p>
          <div className="consent-dialog-actions">
            <button type="button" className="btn-ghost" onClick={() => consentDialogRef.current?.close()}>
              {copy.form.consent.cancel}
            </button>
            <button type="button" className="btn-primary" disabled={submitting} onClick={confirmConsentAndSubmit}>
              {copy.form.consent.confirm}
            </button>
          </div>
        </form>
      </dialog>
    </Form>
  );
}

function truncateChipLabel(text: string, maxChars = 10): string {
  const chars = [...text];
  if (chars.length <= maxChars) return text;
  return `${chars.slice(0, maxChars).join("")}...`;
}

function PresetChips({
  presets,
  ariaLabel,
  onPick,
}: {
  presets: readonly string[];
  ariaLabel: string;
  onPick: (value: string) => void;
}) {
  return (
    <div className="preset-chips" role="group" aria-label={ariaLabel}>
      {presets.map((preset) => (
        <button
          key={preset}
          type="button"
          className="chip chip-preset"
          title={preset}
          onClick={() => onPick(preset)}
        >
          {truncateChipLabel(preset)}
        </button>
      ))}
    </div>
  );
}

function MotionHidden({
  step,
  activeStep,
  name,
  values,
}: {
  step: Step;
  activeStep: Step;
  name: string;
  values: string[];
}) {
  if (step === activeStep) return null;
  return values.map((value) => (
    <input key={`${name}-${value}`} type="hidden" name={name} value={value} />
  ));
}

function Recap({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="recap-card">
      <div className="recap-head">
        <p>{title}</p>
        <button type="button" className="recap-edit" onClick={onEdit}>{copy.form.edit}</button>
      </div>
      <dl>{children}</dl>
    </section>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value || "—"}</dd>
    </>
  );
}

function ledeForStep(step: Step, isStudent: boolean): string {
  if (step === "details") {
    return isStudent ? copy.form.ledes.student_details : copy.form.ledes.tutor_details;
  }
  return copy.form.ledes[step];
}

function validateStep(
  step: Step,
  values: {
    title: string;
    subjects: string[];
    otherSubjects: string;
    levels: string[];
    otherLevels: string;
    modes: string[];
    districts: string[];
    availability: AvailabilitySlot[];
    budget: string;
    rate: string;
    durationHours: string;
    durationMinutes: string;
    contact: string;
    gender: "" | (typeof GENDERS)[number];
    isStudent: boolean;
  },
): string | null {
  if (step === "course") {
    if (values.title.trim().length < 3) return copy.form.errors.title;
    if (values.levels.length < 1) return copy.form.errors.level;
    if (values.isStudent && values.levels.length !== 1) return copy.form.errors.level;
    if (values.subjects.length < 1) return copy.form.errors.subject;
    if (subjectsNeedOther(values.subjects) && values.otherSubjects.trim().length < 2) {
      return copy.form.errors.otherSubjects;
    }
    if (levelsNeedOther(values.levels) && values.otherLevels.trim().length < 2) {
      return copy.form.errors.otherLevels;
    }
    if (values.modes.length < 1) return copy.form.errors.mode;
  }
  if (step === "logistics") {
    if (values.districts.length < 1) return copy.form.errors.district;
    if (values.availability.length < 1) return copy.form.errors.availability;
    if (values.isStudent && values.budget.trim().length < 1) return copy.form.errors.budget;
    if (!values.isStudent && values.rate.trim().length < 1) return copy.form.errors.rate;
    const hours = parseInt(values.durationHours, 10);
    const mins = parseInt(values.durationMinutes, 10);
    const hourVal = Number.isFinite(hours) ? hours : 0;
    const minVal = Number.isFinite(mins) ? mins : 0;
    if (minVal < 0 || minVal > 59) return copy.form.errors.duration;
    if (hourVal * 60 + minVal < 1) return copy.form.errors.duration;
  }
  if (step === "preview") {
    if (!values.gender) return copy.form.errors.gender;
    if (values.contact.trim().length < 5) return copy.form.errors.contact;
  }
  return null;
}

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: { sitekey: string; action?: string }) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}