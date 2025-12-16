import { Button } from 'antd'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addStation, deleteStation, getAllStations, searchStations, updateStation } from '../../store/slices/stationsSlice';
import Swal from "sweetalert2";

export default function StationManager() {
    type StationForm = {
        nameStation: string;
        address: string;
        city: string;
        statusStation: "active" | "inactive";
    };

    const dispatch = useDispatch<any>();
    const { stations, loading } = useSelector((state: any) => state.stations);

    const [form, setForm] = useState<StationForm>({
        nameStation: "",
        address: "",
        city: "",
        statusStation: "active"
    });

    const [errors, setErrors] = useState<{
        nameStation?: string;
        address?: string;
        city?: string;
    }>({});

    const [editingId, setEditingId] = useState<number | null>(null);

    const [keyword, setKeyword] = useState("");

    const validateForm = () => {
        const newErrors: any = {};

        if (!form.nameStation.trim()) {
            newErrors.nameStation = "Tên bến xe không được để trống";
        }

        if (!form.address.trim()) {
            newErrors.address = "Địa chỉ không được để trống";
        }

        if (!form.city.trim()) {
            newErrors.city = "Thành phố không được để trống";
        }

        // check trùng
        const isDuplicate = stations.some(
            (s: any) =>
                s.nameStation.toLowerCase() === form.nameStation.toLowerCase() &&
                s.city.toLowerCase() === form.city.toLowerCase() &&
                s.id !== editingId
        );

        if (isDuplicate) {
            newErrors.nameStation = "Bến xe đã tồn tại tại thành phố này";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (keyword.trim()) {
                dispatch(searchStations(keyword));
            } else {
                dispatch(getAllStations());
            }
        }, 500);

        return () => clearTimeout(timeout);
    }, [keyword]);

    useEffect(() => {
        dispatch(getAllStations());
    }, [dispatch]);

    const stationOld = stations.find((s: any) => s.id === editingId);

    const handleSubmit = async () => {
        if (!validateForm()) return;

        if (editingId) {
            await dispatch(
                updateStation({
                    ...stationOld,
                    nameStation: form.nameStation,
                    address: form.address,
                    city: form.city,
                    statusStation: form.statusStation,
                })
            ).unwrap();

            Swal.fire({
                icon: "success",
                title: "Cập nhật thành công",
                timer: 1500,
                showConfirmButton: false,
            });

        } else {
            await dispatch(
                addStation({
                    nameStation: form.nameStation,
                    address: form.address,
                    city: form.city,
                    statusStation: form.statusStation,
                    companies: []
                })
            ).unwrap();

            Swal.fire({
                icon: "success",
                title: "Thêm thành công",
                timer: 1500,
                showConfirmButton: false,
            });
        }

        setForm({
            nameStation: "",
            address: "",
            city: "",
            statusStation: "active",
        });
        setEditingId(null);
        setErrors({});
    };

    const handleDelete = (id: number) => {
        Swal.fire({
            title: "Xác nhận xóa",
            text: "Bạn có chắc chắn muốn xóa bến xe này?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Xóa",
            cancelButtonText: "Hủy",
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(deleteStation(id));

                Swal.fire({
                    title: "Đã xóa!",
                    text: "Bến xe đã được xóa thành công.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            }
        });
    };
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
                    className="w-full flex items-center gap-3 py-2 px-3 bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                >
                    <i className="fi fi-rr-marker"></i>
                    Quản lý bến xe
                </Link>
                <Link
                    to="/busManager"
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
                >
                    <i className="fi fi-rr-apartment"></i>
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
                    className="w-full flex items-center gap-3 py-2 px-3 hover:bg-blue-50"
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
                <h3 className="text-xl font-bold mb-4">Quản lý bến xe</h3>
                <form className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Tên bến xe</label>
                        <input
                            type="text"
                            name='nameStation'
                            value={form.nameStation}
                            onChange={(e) => {
                                setForm({ ...form, nameStation: e.target.value });
                                setErrors({ ...errors, nameStation: "" });
                            }}
                            className={`border rounded p-2 w-full ${errors.nameStation ? "border-red-500" : "border-gray-300"
                                }`}
                            placeholder='VD: Mỹ Đình'
                        />
                        {errors.nameStation && (
                            <span className="text-red-500 text-sm mt-1">
                                {errors.nameStation}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Địa chỉ</label>
                        <input
                            type="text"
                            name="address"
                            value={form.address}
                            onChange={(e) => {
                                setForm({ ...form, address: e.target.value });
                                setErrors({ ...errors, address: "" });
                            }}
                            className={`border rounded p-2 w-full ${errors.address ? "border-red-500" : "border-gray-300"
                                }`}
                            placeholder='VD: Nam Từ Liên'
                        />
                        {errors.address && (
                            <span className="text-red-500 text-sm mt-1">
                                {errors.address}
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-3 col-span-2 gap-6">
                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Thành phố</label>
                            <input
                                type="text"
                                name="city"
                                value={form.city}
                                onChange={(e) => {
                                    setForm({ ...form, city: e.target.value });
                                    setErrors({ ...errors, city: "" });
                                }}
                                className={`border rounded p-2 w-full ${errors.city ? "border-red-500" : "border-gray-300"
                                    }`}
                                placeholder='VD: Hà Nội'
                            />
                            {errors.city && (
                                <span className="text-red-500 text-sm mt-1">
                                    {errors.city}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Trạng thái</label>
                            <select
                                className="border border-gray-300 rounded p-2 w-full"
                                value={form.statusStation}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        statusStation: e.target.value as "active" | "inactive"
                                    })
                                }
                            >
                                <option value="active">Đang hoạt động</option>
                                <option value="inactive">Ngừng hoạt động</option>
                            </select>
                        </div>

                        <div className="flex items-end justify-end">
                            <Button type="primary" className='w-full h-10!' onClick={handleSubmit}>
                                {editingId ? "Cập nhật bến xe" : "Thêm bến xe"}
                            </Button>
                        </div>
                    </div>
                </form>
                <div className="border-b border-black shadow-sm my-3"></div>
                {/* ============================================================================== */}
                <form action="">
                    <input
                        type="text"
                        placeholder='Tìm kiếm bến xe...'
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="border border-gray-300 rounded p-2 w-full"
                    />
                </form>
                {/* ==================================================================================== */}
                <table className="w-full border-collapse mt-3 shadow-md rounded-lg overflow-hidden">
                    <thead className="bg-blue-600 text-white">
                        <tr>
                            <th className="p-3 text-left">Tên bến</th>
                            <th className="p-3 text-left">Địa chỉ</th>
                            <th className="p-3 text-left">Thành phố</th>
                            <th className="p-3 text-left">Trạng thái</th>
                            <th className="p-3 text-center">Thao tác</th>
                        </tr>
                    </thead>

                    <tbody>
                        {stations.map((item: any) => (
                            <tr key={item.id} className="hover:bg-gray-100">
                                <td className="p-3">{item.nameStation}</td>
                                <td className="p-3">{item.address}</td>
                                <td className="p-3">{item.city}</td>
                                <td className="p-3">
                                    {item.statusStation === "active" ? (
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                                            Đang hoạt động
                                        </span>
                                    ) : (
                                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">
                                            Ngừng hoạt động
                                        </span>
                                    )}
                                </td>
                                <td className="p-3 text-center flex justify-center gap-2">
                                    <button
                                        className="px-3 py-1 bg-yellow-400 text-white rounded"
                                        onClick={() => {
                                            setEditingId(item.id);
                                            setForm({
                                                nameStation: item.nameStation,
                                                address: item.address,
                                                city: item.city,
                                                statusStation: item.statusStation,
                                            });
                                        }}
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        className="px-3 py-1 bg-red-500 text-white rounded"
                                        onClick={() => handleDelete(item.id)}
                                    >Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>
        </div>
    )
}
