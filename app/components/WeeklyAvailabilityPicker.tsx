import { useMemo, useState } from "react";
import { copy } from "../copy/zh-HK";
import {
  DATE_AVAILABLE_TYPES,
  SCHEDULE_BANDS,
  availabilitySlotKey,
  formatAvailabilitySummary,
  type AvailabilitySlot,
} from "../models/listing";

function formatHourLabel(time: AvailabilitySlot["time"]): string {
  if (time === "全日") return copy.form.schedule.allDay;
  return time.replace(":00", "");
}

export function WeeklyAvailabilityPicker({
  value,
  onChange,
  hiddenName,
}: {
  value: AvailabilitySlot[];
  onChange: (next: AvailabilitySlot[]) => void;
  hiddenName?: string;
}) {
  const selected = useMemo(() => new Set(value.map(availabilitySlotKey)), [value]);
  const weekdayLabel = (day: string) => copy.form.weekdays[day] ?? day;
  const weekdayShort = (day: string) => copy.form.weekdaysShort[day] ?? day;

  const [focusedDay, setFocusedDay] = useState<AvailabilitySlot["day"]>(
    () => value[0]?.day ?? "Monday",
  );

  const slotsForDay = (day: AvailabilitySlot["day"]) =>
    value.filter((slot) => slot.day === day).length;

  const panelId = "schedule-times-panel";

  function isOn(day: AvailabilitySlot["day"], time: AvailabilitySlot["time"]): boolean {
    return selected.has(availabilitySlotKey({ day, time }));
  }

  function toggle(day: AvailabilitySlot["day"], time: AvailabilitySlot["time"]) {
    const key = availabilitySlotKey({ day, time });
    if (selected.has(key)) {
      onChange(value.filter((slot) => availabilitySlotKey(slot) !== key));
      return;
    }

    let next = value.filter((slot) => slot.day !== day || slot.time !== time);
    if (time === "全日") {
      next = next.filter((slot) => slot.day !== day);
      next.push({ day, time });
    } else {
      next = next.filter((slot) => !(slot.day === day && slot.time === "全日"));
      next.push({ day, time });
    }
    onChange(next);
  }

  function clearDay(day: AvailabilitySlot["day"]) {
    onChange(value.filter((slot) => slot.day !== day));
  }

  const summary = formatAvailabilitySummary(value, weekdayLabel);

  return (
    <div className="schedule">
      <div className="schedule-head">
        <span className="gms-label">{copy.form.fields.schedule}</span>
        <span className="schedule-hint">{copy.form.schedule.hint}</span>
      </div>
      {hiddenName ? (
        <input type="hidden" name={hiddenName} value={JSON.stringify(value)} />
      ) : null}

      <div role="group" aria-label={copy.form.fields.schedule} className="schedule-body">
        <div className="schedule-days" role="tablist" aria-label={copy.form.schedule.day}>
          {DATE_AVAILABLE_TYPES.map((day) => {
            const count = slotsForDay(day);
            const focused = focusedDay === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                id={`schedule-day-${day}`}
                className={`schedule-day-chip${focused ? " is-focused" : ""}${count > 0 ? " has-slots" : ""}`}
                aria-selected={focused}
                aria-controls={panelId}
                onClick={() => setFocusedDay(day)}
              >
                <span className="schedule-day-chip-label">{weekdayShort(day)}</span>
                {count > 0 ? (
                  <span className="schedule-day-chip-count" aria-hidden="true">
                    {count}
                  </span>
                ) : null}
                <span className="sr-only">{weekdayLabel(day)}</span>
              </button>
            );
          })}
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={`schedule-day-${focusedDay}`}
          className="schedule-panel"
        >
          <div className="schedule-panel-head">
            <span className="schedule-panel-title">{weekdayLabel(focusedDay)}</span>
            {slotsForDay(focusedDay) > 0 ? (
              <button
                type="button"
                className="schedule-clear"
                onClick={() => clearDay(focusedDay)}
              >
                {copy.form.schedule.clear}
              </button>
            ) : null}
          </div>

          <div className="schedule-band">
            <button
              type="button"
              className="chip schedule-hour-chip"
              aria-pressed={isOn(focusedDay, "全日")}
              onClick={() => toggle(focusedDay, "全日")}
            >
              {copy.form.schedule.allDay}
            </button>
          </div>

          {SCHEDULE_BANDS.map((band) => (
            <div key={band.id} className="schedule-band">
              <p className="schedule-band-label">{copy.form.schedule.bands[band.id]}</p>
              <div className="schedule-hours">
                {band.hours.map((time) => {
                  const on = isOn(focusedDay, time);
                  return (
                    <button
                      key={time}
                      type="button"
                      className="chip schedule-hour-chip"
                      aria-pressed={on}
                      aria-label={`${weekdayLabel(focusedDay)} ${formatHourLabel(time)}`}
                      onClick={() => toggle(focusedDay, time)}
                    >
                      {formatHourLabel(time)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {summary ? (
          <div className="schedule-summary">
            <p className="schedule-summary-label">{copy.form.schedule.summary}</p>
            <p className="schedule-summary-text">{summary}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}