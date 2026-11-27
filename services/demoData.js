import { getNowInRestaurant, isClosedDay } from "../config/schedule.js";
import generateCode from "../util/generateCode.js";

const PEOPLE = [
  { name: 'Luis Martínez', email: 'luis.martinez@example.com', phone: '5523456789' },
  { name: 'Sofía Ramírez', email: 'sofia.ramirez@example.com', phone: '5587654321' },
  { name: 'Ana García', email: 'ana.garcia@example.com', phone: '3312345678' },
  { name: 'Diego López', email: 'diego.lopez@example.com', phone: '3399887766' },
  { name: 'Valeria Torres', email: 'valeria.torres@example.com', phone: '3765551234' },
  { name: 'Mateo Flores', email: 'mateo.flores@example.com', phone: '5566778899' },
  { name: 'Camila Reyes', email: 'camila.reyes@example.com', phone: '3334455667' },
  { name: 'Jorge Hernández', email: 'jorge.hernandez@example.com', phone: '5511223344' },
  { name: 'Fernanda Cruz', email: 'fernanda.cruz@example.com', phone: '3317788990' },
  { name: 'Ricardo Morales', email: 'ricardo.morales@example.com', phone: '5522334455' },
  { name: 'Elena Ruiz', email: 'elena.ruiz@example.com', phone: '3766543210' },
  { name: 'Pablo Vargas', email: 'pablo.vargas@example.com', phone: '5544556677' },
]

const DAY_PLAN = [
  { time: '13:30', guests: 4 },
  { time: '14:00', guests: 2, specialRequest: 'Mesa en terraza' },
  { time: '14:00', guests: 6 },
  { time: '15:00', guests: 2, specialRequest: 'Aniversario, una vela en el postre' },
  { time: '19:00', guests: 3, specialRequest: 'Silla para bebé' },
  { time: '19:30', guests: 4, specialRequest: 'Cumpleaños' },
  { time: '19:30', guests: 6, specialRequest: 'Alergia a nueces' },
  { time: '19:30', guests: 5, status: 'cancelled' },
  { time: '21:00', guests: 4 },
]

const FULL_SLOT = [
  { time: '20:00', guests: 8, specialRequest: 'Cena de empresa' },
  { time: '20:00', guests: 6 },
  { time: '20:00', guests: 6 },
]

function addDays(dateStr, days) {
  const [year, month, day] = dateStr.split('-').map(Number)

  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

export function buildDemoReservations() {
  const today = getNowInRestaurant().date
  const reservations = []
  let n = 0

  for (let offset = 0; offset < 7; offset++) {
    const date = addDays(today, offset)
    if (isClosedDay(date)) continue

    const plan = offset === 2 ? [...DAY_PLAN, ...FULL_SLOT] : DAY_PLAN
    for (const item of plan) {
      const person = PEOPLE[n % PEOPLE.length]
      n++
      reservations.push({ ...item, ...person, date, code: generateCode() })
    }
  }
  return reservations
}