import React from 'react'
import { Link } from 'react-router-dom'

export default function PaymentManager() {
    return (
        <div className="flex h-screen bg-white">
            <aside className="w-64 bg-white shadow">
                <p className=' text-blue-600 text-3xl font-bold'>🚌 Bus Manager</p>
                <div className="border-b border-gray-200 shadow-sm my-3"></div>
                <Link
                    to="/admin/statistics"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-chart-histogram"></i>
                    Thống kê & báo cáo
                </Link>
                <Link
                    to="/admin/stationManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-apartment"></i>
                    Quản lý bến xe
                </Link>
                <Link
                    to="/admin/busManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-marker"></i>
                    Quản lý nhà xe
                </Link>
                <Link
                    to="/admin/carManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-bus-alt"></i>
                    Quản lý xe
                </Link>
                <Link
                    to="/admin/seatManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-chair-office"></i>
                    Quản lý ghế
                </Link>
                <Link
                    to="/admin/routersManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-route"></i>
                    Quản lý tuyến đường
                </Link>
                <Link
                    to="/admin/schedulesManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-calendar"></i>
                    Quản lý lịch trình
                </Link>
                <Link
                    to="/admin/cancelTicketManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-document"></i>
                    Chính sách hủy vé
                </Link>
                <Link
                    to="/admin/ratingManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-star"></i>
                    Quản lý đánh giá
                </Link>
                <Link
                    to="/admin/ticketOrderManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-rectangle-list"></i>
                    Quản lý đơn đặt vé
                </Link>
                <Link
                    to="/admin/paymentManager"
                    className="w-full flex items-center gap-3 py-2 px-3 bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                >
                    <i className="fi fi-rr-credit-card"></i>
                    Nhà cung cấp thanh toán
                </Link>
                <Link
                    to="/admin/bannerManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-picture"></i>
                    Quản lý banner
                </Link>
                <Link
                    to="/admin/userManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-users"></i>
                    Quản lý người dùng
                </Link>
                <div className="border-b border-gray-200 shadow-sm my-3"></div>
                <Link
                    to="/admin/login"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-red-200 text-red-600"
                >
                    <i className="fi fi-rr-exit"></i>
                    Đăng xuất
                </Link>
            </aside>

            <main className="flex-1 m-4 border">
                Nhà cung cấp thanh toán
            </main>
        </div>
    )
}
