export function getGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Shubh Vivah: Siddharth Singh & Vartika Singh",
    dates: "20270119T133000Z/20270119T183000Z", // 19 Jan 2027, 7:00 PM – 12:00 AM IST
    details:
      "By the immense grace of Chora Mai Odna Maa, we cordially invite you to the auspicious Panigrahan Sanskar of Chi. Siddharth Singh (Kau) & Ayu. Vartika Singh (Khushi).\n\nContacts: +91 95585 03359 / +91 74330 57158 / +91 99984 24146",
    location:
      "Arihant Prestige, B-908, Kachigam Road, Next to Sai Baba Temple, Vapi, Dist. Valsad, Gujarat",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function openGoogleCalendar() {
  if (typeof window === "undefined") return;
  window.open(getGoogleCalendarUrl(), "_blank", "noopener,noreferrer");
}

export function downloadWeddingICS() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Siddharth and Vartika Wedding//Utsav Gold//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:siddharth-vartika-shubh-vivah-2027@wedding",
    "DTSTAMP:20261218T120000Z",
    "DTSTART:20270119T133000Z",
    "DTEND:20270119T183000Z",
    "SUMMARY:Shubh Vivah: Siddharth Singh & Vartika Singh",
    "DESCRIPTION:By the immense grace of Chora Mai Odna Maa\\, you are cordially invited to the auspicious Panigrahan Sanskar of Chi. Siddharth Singh (Kau) & Ayu. Vartika Singh (Khushi). Contact: +91 95585 03359 / +91 74330 57158 / +91 99984 24146",
    "LOCATION:Arihant Prestige\\, B-908\\, Kachigam Road\\, Next to Sai Baba Temple\\, Vapi\\, Dist. Valsad\\, Gujarat",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Siddharth-Vartika-Wedding-2027.ics";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
