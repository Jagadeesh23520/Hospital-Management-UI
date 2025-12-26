export interface Appointment {
  id: number;
  patientName: string;
  doctorName: string;
  department: string;
  status: 'BOOKED' | 'IN_PROGRESS' | 'SOLVED' | 'REJECTED' | 'CANCELLED';
}
