import catchAsync from "../util/catchAsync.js";
import Reservation from "../models/reservationModel.js";
import { buildDemoReservations } from "../services/demoData.js";
import AppError from "../util/appError.js";


export const resetDemo = catchAsync(async (req, res, next) => {
  const secret = process.env.CRON_SECRET

  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return next(new AppError('No autorizado', 401))
  }

  await Reservation.deleteMany({})
  const inserted = await Reservation.insertMany(buildDemoReservations())

  res.status(200).json({
    status: 'success',
    results: inserted.length
  })
})