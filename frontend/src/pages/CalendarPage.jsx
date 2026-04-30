import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import toast from "react-hot-toast";
import { calendarService } from "../services/calendarService";
import { Modal } from "../components/ui/Modal";

const eventFormDefaults = {
  title: "",
  description: "",
  date: "",
  endDate: "",
  category: "study"
};

export const CalendarPage = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(eventFormDefaults);
  const [open, setOpen] = useState(false);

  const loadEvents = async () => {
    const { data } = await calendarService.list();
    setEvents(data.data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const calendarEvents = useMemo(
    () =>
      events.map((event) => ({
        id: event._id,
        title: event.title,
        start: event.date,
        end: event.endDate,
        extendedProps: event
      })),
    [events]
  );

  const handleSave = async (event) => {
    event.preventDefault();
    await calendarService.create(form);
    toast.success("Event saved.");
    setOpen(false);
    setForm(eventFormDefaults);
    await loadEvents();
  };

  const handleDelete = async (id) => {
    await calendarService.remove(id);
    toast.success("Event deleted.");
    await loadEvents();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button className="btn-primary" onClick={() => setOpen(true)}>
          Add Event
        </button>
      </div>

      <div className="surface overflow-hidden p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay"
          }}
          events={calendarEvents}
          height="auto"
          selectable
          select={(selection) => {
            setForm((current) => ({ ...current, date: selection.startStr, endDate: selection.endStr }));
            setOpen(true);
          }}
          eventClick={({ event }) => handleDelete(event.id)}
        />
      </div>

      <Modal open={open} title="Create Calendar Event" onClose={() => setOpen(false)}>
        <form className="space-y-4" onSubmit={handleSave}>
          <input className="input" placeholder="Title" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
          <textarea
            className="input"
            rows="3"
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <input className="input" type="datetime-local" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
            <input
              className="input"
              type="datetime-local"
              value={form.endDate}
              onChange={(event) => setForm((current) => ({ ...current, endDate: event.target.value }))}
            />
          </div>
          <input className="input" placeholder="Category" value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} />
          <button className="btn-primary w-full">Save Event</button>
        </form>
      </Modal>
    </div>
  );
};
