import { type Flight, type Recording, type Incident, type Alert, type AudioFile } from './types';

export const mockFlights: Flight[] = [
  { id: 'FL001', callsign: 'UA248', origin: 'SFO', destination: 'JFK', departureTime: new Date('2024-07-27T10:00:00Z'), arrivalTime: new Date('2024-07-27T18:00:00Z'), status: 'In Flight' },
  { id: 'FL002', callsign: 'DL589', origin: 'LAX', destination: 'ORD', departureTime: new Date('2024-07-27T11:30:00Z'), arrivalTime: new Date('2024-07-27T17:30:00Z'), status: 'In Flight' },
  { id: 'FL003', callsign: 'AA121', origin: 'DFW', destination: 'MIA', departureTime: new Date('2024-07-27T09:15:00Z'), arrivalTime: new Date('2024-07-27T12:45:00Z'), status: 'Landed' },
  { id: 'FL004', callsign: 'SW45', origin: 'LHR', destination: 'DXB', departureTime: new Date('2024-07-27T14:00:00Z'), arrivalTime: new Date('2024-07-27T22:00:00Z'), status: 'On Time' },
];

export const mockRecordings: Recording[] = [
  { id: 'REC001', flightId: 'FL001', callsign: 'UA248', date: new Date('2024-07-27T10:00:00Z'), duration: '08:00:00', fileSize: '1.2 GB', status: 'Normal' },
  { id: 'REC002', flightId: 'FL002', callsign: 'DL589', date: new Date('2024-07-27T11:30:00Z'), duration: '06:00:00', fileSize: '980 MB', status: 'Normal' },
  { id: 'REC003', flightId: 'FL003', callsign: 'AA121', date: new Date('2024-07-27T09:15:00Z'), duration: '03:30:00', fileSize: '540 MB', status: 'Incident' },
  { id: 'REC004', flightId: 'FL005', callsign: 'BA283', date: new Date('2024-07-26T22:00:00Z'), duration: '25:00:00', fileSize: '3.1 GB', status: 'Flagged' },
  { id: 'REC005', flightId: 'FL006', callsign: 'EK202', date: new Date('2024-07-26T18:45:00Z'), duration: '14:30:00', fileSize: '2.2 GB', status: 'Normal' },
  { id: 'REC006', flightId: 'FL007', callsign: 'QF11', date: new Date('2024-07-26T12:00:00Z'), duration: '11:00:00', fileSize: '1.8 GB', status: 'Normal' },
];

export const mockIncidents: Incident[] = [
  { id: 'INC001', recordingId: 'REC003', flightId: 'FL003', callsign: 'AA121', timestamp: new Date('2024-07-27T10:05:21Z'), severity: 'High', description: 'Uncommanded pitch up during climb, followed by stall warning.', status: 'Under Investigation' },
  { id: 'INC002', recordingId: 'REC004', flightId: 'FL005', callsign: 'BA283', timestamp: new Date('2024-07-26T23:10:45Z'), severity: 'Medium', description: 'Engine vibration advisory on ENG 2.', status: 'Open' },
];

export const mockAlerts: Alert[] = [
    { id: 'ALERT001', timestamp: new Date(Date.now() - 2 * 60 * 1000), type: 'Audio Anomaly', severity: 'Critical', message: 'Stall warning detected on flight UA248.', isRead: false },
    { id: 'ALERT002', timestamp: new Date(Date.now() - 5 * 60 * 1000), type: 'Flight', severity: 'Warning', message: 'DL589 deviated from planned altitude.', isRead: false },
    { id: 'ALERT003', timestamp: new Date(Date.now() - 15 * 60 * 1000), type: 'System', severity: 'Info', message: 'Storage capacity at 85%.', isRead: true },
    { id: 'ALERT004', timestamp: new Date(Date.now() - 30 * 60 * 1000), type: 'Audio Anomaly', severity: 'Warning', message: 'Unusual cabin pressure tone on AA121.', isRead: true },
    { id: 'ALERT005', timestamp: new Date(Date.now() - 60 * 60 * 1000), type: 'System', severity: 'Info', message: 'CVR-B7 unit successfully synced.', isRead: true },
];

export const flightDataPoints = Array.from({ length: 100 }, (_, i) => ({
  time: i,
  altitude: 35000 + Math.sin(i * 0.2) * 1000 + (Math.random() - 0.5) * 200,
  speed: 480 + Math.cos(i * 0.2) * 20 + (Math.random() - 0.5) * 10,
  heading: 270 + Math.sin(i * 0.1) * 15 + (Math.random() - 0.5) * 5,
}));

export const mockAudioFiles: AudioFile[] = [
  { id: 'aud001', title: 'Cockpit Comms - Pre-flight', url: 'https://ik.imagekit.io/fwqphsval/i-can-fly-official-music-video.mp3?updatedAt=1761623635310', duration: '02:45' },
  { id: 'aud002', title: 'Takeoff and Climb - UA248', url: 'https://storage.googleapis.com/studioprod-assets/assets/takeoff-climb.mp3', duration: '05:12' },
  { id: 'aud003', title: 'ATC Handover - Sector 4', url: 'https://storage.googleapis.com/studioprod-assets/assets/atc-handover.mp3', duration: '01:30' },
  { id: 'aud004', title: 'Cabin Announcement - Turbulence', url: 'https://storage.googleapis.com/studioprod-assets/assets/cabin-announcement-turbulence.mp3', duration: '00:55' },
  { id: 'aud005', title: 'Landing Preparations', url: 'https://storage.googleapis.com/studioprod-assets/assets/landing-preparations.mp3', duration: '03:18' },
];
