import { Hono } from 'hono'
import * as z from 'zod'
import { zValidator } from '@hono/zod-validator'

const productsRoutes = new Hono()

const createReservationSchema = z.object({
    Reservation: z.number('กรุณากรอกรหัสการจอง'),

    CheckInDate: z.string('กรุณากรอกวันที่เข้าจอง').optional(),
    CheckOutDate: z.string('กรุณากรอกวันที่ออก').optional(),
    Status: z.string('กรุณากรอกสถาณะการจอง').optional(),
    Notes: z.string('note').optional(),
})



productsRoutes.post('/',
    zValidator('json', createReservationSchema)
    , async (c) => {
    const body = await c.req.json()
    return c.json({ message: 'Products created', data: body })
    })

export default productsRoutes