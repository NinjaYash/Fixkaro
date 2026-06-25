import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { supabase } from '../utils/supabase'

const BookingContext = createContext({})

export const useBookings = () => useContext(BookingContext)

export const BookingProvider = ({ children }) => {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  // Load bookings from Supabase when user changes
  useEffect(() => {
    const fetchBookings = async () => {
      if (user) {
        try {
          const { data, error } = await supabase
            .from('bookings')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
          
          if (error) throw error
          
          // Map DB columns to match frontend expectations (camelCase vs snake_case if needed)
          // DB has service_name, service_icon, service_category, service_price
          const formattedBookings = data.map(b => ({
            id: b.id,
            serviceName: b.service_name,
            serviceIcon: b.service_icon,
            serviceCategory: b.service_category,
            servicePrice: b.service_price,
            date: b.date,
            time: b.time,
            phone: b.phone,
            address: b.address,
            status: b.status,
            createdAt: b.created_at
          }))
          
          setBookings(formattedBookings)
        } catch (error) {
          console.error("Error fetching bookings:", error.message)
          setBookings([])
        }
      } else {
        setBookings([])
      }
      setLoading(false)
    }

    fetchBookings()
  }, [user])

  const addBooking = async (booking) => {
    if (!user) return null

    try {
      const { data, error } = await supabase
        .from('bookings')
        .insert([{
          user_id: user.id,
          service_name: booking.serviceName,
          service_icon: booking.serviceIcon,
          service_category: booking.serviceCategory,
          service_price: booking.servicePrice,
          date: booking.date,
          time: booking.time,
          phone: booking.phone,
          address: booking.address,
          status: 'Confirmed'
        }])
        .select()
        .single()

      if (error) throw error

      const newBooking = {
        id: data.id,
        serviceName: data.service_name,
        serviceIcon: data.service_icon,
        serviceCategory: data.service_category,
        servicePrice: data.service_price,
        date: data.date,
        time: data.time,
        phone: data.phone,
        address: data.address,
        status: data.status,
        createdAt: data.created_at
      }

      setBookings((prev) => [newBooking, ...prev])
      return newBooking
    } catch (error) {
      console.error("Error adding booking:", error.message)
      throw error
    }
  }

  const cancelBooking = async (bookingId) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'Cancelled' })
        .eq('id', bookingId)
        .eq('user_id', user.id) // extra safety check

      if (error) throw error

      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: 'Cancelled' } : b
        )
      )
    } catch (error) {
      console.error("Error cancelling booking:", error.message)
      throw error
    }
  }

  const value = {
    bookings,
    addBooking,
    cancelBooking,
    loading
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}
