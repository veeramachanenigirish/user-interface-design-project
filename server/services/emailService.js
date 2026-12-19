import nodemailer from 'nodemailer';

export function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

export function getRequiredEmailEnvVars() {
  return ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'];
}

export async function sendTripReminderEmail({ toEmail, userName, trip, reminderType = 'confirmation' }) {
  if (!isEmailConfigured()) {
    return {
      configured: false,
      sent: false,
      message:
        'Email service is not configured yet. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and SMTP_FROM in .env to enable real email delivery.',
    };
  }

  if (!toEmail) {
    return {
      configured: true,
      sent: false,
      message: 'No verified user email address is available.',
    };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const subject =
    reminderType === 'confirmation'
      ? `DreamMap Trip Saved: ${trip.tripName} (${trip.destinationCity || trip.destinationId})`
      : `DreamMap Upcoming Trip Reminder: ${trip.tripName}`;

  const totalKm = trip.distanceSummary?.totalDistanceKm ?? 0;
  const activitiesCount = (trip.days || []).reduce((acc, d) => acc + (d.activities?.length || 0), 0);

  const html = `
    <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #18181b;">
      <h2 style="color: #0f4c5c; margin-bottom: 8px;">DreamMap — Your Journey Summary</h2>
      <p>Hi ${userName || 'Traveller'},</p>
      <p>Here are the details for your planned trip <strong>${trip.tripName}</strong>:</p>
      <ul>
        <li><strong>Destination:</strong> ${trip.destinationCity || trip.destinationId}${trip.destinationCountry ? `, ${trip.destinationCountry}` : ''}</li>
        <li><strong>Dates:</strong> ${trip.departureDate} to ${trip.returnDate}</li>
        <li><strong>Planned Activities:</strong> ${activitiesCount}</li>
        <li><strong>Total Estimated Distance:</strong> ${totalKm} km</li>
      </ul>
      <p style="color: #52525b; font-size: 13px;">You are receiving this email because you enabled trip reminders in DreamMap.</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: toEmail,
    subject,
    html,
  });

  return {
    configured: true,
    sent: true,
    message: `Reminder email sent to ${toEmail}.`,
  };
}
