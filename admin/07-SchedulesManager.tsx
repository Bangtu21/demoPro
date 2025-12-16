import { Button } from 'antd'
import React from 'react'
import { Link } from 'react-router-dom'

export default function SchedulesManager() {
    return (
        <div className="flex h-screen bg-white">
            <aside className="w-64 bg-white shadow">
                <p className=' text-blue-600 text-3xl font-bold'>🚌 Bus Manager</p>
                <div className="border-b border-gray-200 shadow-sm my-3"></div>
                <Link
                    to="/statistics"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-chart-histogram"></i>
                    Thống kê & báo cáo
                </Link>
                <Link
                    to="/stations"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-apartment"></i>
                    Quản lý bến xe
                </Link>
                <Link
                    to="/busManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-marker"></i>
                    Quản lý nhà xe
                </Link>
                <Link
                    to="/carManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-bus-alt"></i>
                    Quản lý xe
                </Link>
                <Link
                    to="/seatManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-chair-office"></i>
                    Quản lý ghế
                </Link>
                <Link
                    to="/routersManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-route"></i>
                    Quản lý tuyến đường
                </Link>
                <Link
                    to="/schedulesManager"
                    className="w-full flex items-center gap-3 py-2 px-3 bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                >
                    <i className="fi fi-rr-calendar"></i>
                    Quản lý lịch trình
                </Link>
                <Link
                    to="/cancelTicketManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-document"></i>
                    Chính sách hủy vé
                </Link>
                <Link
                    to="/ratingManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-star"></i>
                    Quản lý đánh giá
                </Link>
                <Link
                    to="/ticketOrderManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-rectangle-list"></i>
                    Quản lý đơn đặt vé
                </Link>
                <Link
                    to="/paymentManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-credit-card"></i>
                    Nhà cung cấp thanh toán
                </Link>
                <Link
                    to="/bannerManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-picture"></i>
                    Quản lý banner
                </Link>
                <Link
                    to="/userManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-users"></i>
                    Quản lý người dùng
                </Link>
                <div className="border-b border-gray-200 shadow-sm my-3"></div>
                <Link
                    to="/login"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-red-200 text-red-600"
                >
                    <i className="fi fi-rr-exit"></i>
                    Đăng xuất
                </Link>
            </aside>

            <main className="flex-1 m-4 p-6 rounded-lg bg-white shadow">
                <h3 className="text-xl font-bold mb-4">Quản lý lịch trình</h3>

                <form className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Tuyến đường</label>
                        <select className="border border-gray-300 rounded p-2">
                            <option>Hà Nội - Hải Phòng</option>
                            <option>Hà Nội - Nam Định</option>
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Xe (Biển số)</label>
                        <select className="border border-gray-300 rounded p-2">
                            <option>30A-12345</option>
                            <option>29B-67890</option>
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Giờ đi</label>
                        <input
                            type="time"
                            className="border border-gray-300 rounded p-2"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Giá vé (VNĐ)</label>
                        <input
                            type="number"
                            placeholder="150000"
                            className="border border-gray-300 rounded p-2"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Trạng thái</label>
                        <select className="border border-gray-300 rounded p-2">
                            <option>Hoạt động</option>
                            <option>Ngừng hoạt động</option>
                        </select>
                    </div>

                    <div className="flex items-end">
                        <Button type="primary" className="w-full h-10!">
                            Thêm lịch trình
                        </Button>
                    </div>
                </form>
                <div className="border-b border-black shadow-sm my-3"></div>
                <table className="w-full border-collapse mt-4 shadow-md rounded-lg overflow-hidden">
                    <thead>
                        <tr className="bg-blue-600 text-white">
                            <th className="p-3 text-left">Tuyến đường</th>
                            <th className="p-3 text-left">Xe (Biển số)</th>
                            <th className="p-3 text-left">Nhà xe</th>
                            <th className="p-3 text-left">Giờ đi</th>
                            <th className="p-3 text-left">Giá vé</th>
                            <th className="p-3 text-left">Trạng thái</th>
                            <th className="p-3 text-center">Thao tác</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr className="hover:bg-gray-50">
                            <td className="p-3">Hà Nội - Hải Phòng</td>
                            <td className="p-3">30A-12345</td>
                            <td className="p-3">Nhà xe Tú Bàng</td>
                            <td className="p-3">08:30</td>
                            <td className="p-3 text-green-600 font-medium">
                                150.000 đ
                            </td>
                            <td className="p-3">
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                    Hoạt động
                                </span>
                            </td>
                            <td className="p-3">
                                <div className="flex justify-center gap-2">
                                    <button className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500">
                                        Sửa
                                    </button>
                                    <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                                        Xóa
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </main>
        </div>
    )
}
