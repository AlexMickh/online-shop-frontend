import axios, { HttpStatusCode } from "axios"
import { ErrorBadRequest } from "../../utils/errors/badRequest.error"

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderData {
  items: CartItem[];
  total: number;
  deliveryType: 'pickup' | 'courier';
  paymentType: 'immediately' | 'onDelivery';
  paymentMethod: 'balance' | 'qcassa';
  address?: string;
}

export interface PaymentResponse {
  success: boolean;
  orderId?: string;
  message?: string;
  redirectUrl?: string;
}

export const register = async (login: string, email: string, password: string) => {
    try {
        await axios.post('http://localhost:8080/auth/register', { login, email, password })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            }
            else {
                throw new Error('')
            }
        }
    }
}

export const login = async (email: string, password: string) => {
    try {
        await axios.post('http://localhost:8080/auth/register', { email, password })
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('not valid data')
            }
            else {
                throw new Error('')
            }
        }        
    }
}

export const getUserProfile = async () => {
    try {
        const response = await axios.get('http://localhost:8080/auth/profile')
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.Unauthorized) {
                throw new Error('User not authenticated')
            } else {
                throw new Error('Failed to load user profile')
            }
        }
        throw error
    }
}

// Обновление профиля
export const updateProfile = async (profileData: {
    name?: string;
    email?: string;
    password?: string;
}) => {
    try {
        const response = await axios.put('http://localhost:8080/auth/profile', profileData)
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('Invalid profile data')
            } else {
                throw new Error('Failed to update profile')
            }
        }
        throw error
    }
}

export const logout = async () => {
    try {
        await axios.post('http://localhost:8080/auth/logout')
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error('Failed to logout')
        }
        throw error
    }
}

export const getNotifications = async () => {
    try {
        const response = await axios.get('http://localhost:8080/notifications')
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error('Failed to load notifications')
        }
        throw error
    }
}

export const getBalance = async () => {
    try {
        const response = await axios.get('http://localhost:8080/user/balance')
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error('Failed to load balance')
        }
        throw error
    }
}

export const getUserOrders = async () => {
    try {
        const response = await axios.get('http://localhost:8080/user/orders')
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error('Failed to load orders')
        }
        throw error
    }
}

export const processPayment = async (orderData: OrderData): Promise<PaymentResponse> => {
    try {
        const response = await axios.post('http://localhost:8080/payment/process', orderData)
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.BadRequest) {
                throw new ErrorBadRequest('Invalid payment data')
            } else if (error.status === HttpStatusCode.PaymentRequired) {
                throw new Error('Insufficient funds')
            } else if (error.status === HttpStatusCode.Unauthorized) {
                throw new Error('User not authenticated')
            } else {
                throw new Error('Payment processing failed')
            }
        }
        throw error
    }
}

export const getCartItems = async (): Promise<CartItem[]> => {
    try {
        const response = await axios.get('http://localhost:8080/cart/items')
        return response.data
    } catch (error) {
        if (axios.isAxiosError(error)) {
            if (error.status === HttpStatusCode.Unauthorized) {
                throw new Error('User not authenticated')
            } else {
                throw new Error('Failed to load cart items')
            }
        }
        throw error
    }
}
