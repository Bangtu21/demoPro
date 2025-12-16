import { Button } from 'antd'
import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'
import { addRouter, deleteRouter, getAllStationsWithRouters, updateRouter } from '../../store/slices/routerSlice';
import Swal from "sweetalert2";

export default function RoutersManager() {
    const dispatch = useDispatch();
    const { stations } = useSelector((state: any) => state.router);

    const [fromCity, setFromCity] = useState("");
    const [toCity, setToCity] = useState("");

    const [errors, setErrors] = useState<any>({});

    const [distance, setDistance] = useState("");
    const [estimatedTime, setEstimatedTime] = useState("");
    const [statusRouter, setStatusRouter] = useState<"active" | "inactive">("active");

    // dùng cho sửa
    const [editingRouter, setEditingRouter] = useState<any>(null);

    useEffect(() => {
        dispatch(getAllStationsWithRouters() as any);
    }, [dispatch]);

    const selectedStation = useMemo(() => {
        return stations.find((s: any) => s.city === fromCity);
    }, [fromCity, stations]);

    const defaultCompany = selectedStation?.companies?.[0];
    const defaultVehicle = defaultCompany?.vehicle?.[0];

    // 👉 Lấy city không trùng nhau
    const cities = useMemo(() => {
        return Array.from(
            new Set(stations.map((s: any) => s.city))
        );
    }, [stations]);

    const routers = useMemo(() => {
        return stations.flatMap((s: any) =>
            s.companies.flatMap((c: any) =>
                c.vehicle.flatMap((v: any) =>
                    v.routers.map((r: any) => ({
                        ...r,
                        stationId: s.id,
                        companyId: c.id,
                        vehicleId: v.id
                    }))
                )
            )
        );
    }, [stations]);

    const validate = () => {
        const newErrors: any = {};

        if (!fromCity) {
            newErrors.fromCity = "Vui lòng chọn điểm đi";
        }

        if (!toCity) {
            newErrors.toCity = "Vui lòng chọn điểm đến";
        } else if (toCity === fromCity) {
            newErrors.toCity = "Điểm đến không được trùng điểm đi";
        }

        if (!distance) {
            newErrors.distance = "Vui lòng nhập quãng đường";
        } else if (Number(distance) <= 0) {
            newErrors.distance = "Quãng đường phải lớn hơn 0";
        }

        if (!estimatedTime) {
            newErrors.estimatedTime = "Vui lòng nhập thời gian";
        } else if (Number(estimatedTime) <= 0) {
            newErrors.estimatedTime = "Thời gian phải lớn hơn 0";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;

        if (!selectedStation || !defaultCompany || !defaultVehicle) {
            alert("Không tìm thấy bến xe phù hợp");
            return;
        }

        const routerData = {
            from: fromCity,
            to: toCity,
            distance: Number(distance),
            estimatedTime,
            statusRouter
        };

        if (editingRouter) {
            // UPDATE
            dispatch(
                updateRouter({
                    stationId: editingRouter.stationId,
                    companyId: editingRouter.companyId,
                    vehicleId: editingRouter.vehicleId,
                    routerId: editingRouter.id,
                    router: routerData
                }) as any
            );
            Swal.fire({
                icon: "success",
                title: "Cập nhật thành công",
                text: "Tuyến đường đã được cập nhật!",
                timer: 1500,
                showConfirmButton: false
            });
        } else {
            // ADD
            dispatch(
                addRouter({
                    stationId: selectedStation.id,
                    companyId: defaultCompany.id,
                    vehicleId: defaultVehicle.id,
                    router: routerData
                }) as any
            );
            Swal.fire({
                icon: "success",
                title: "Thành công",
                text: "Thêm tuyến đường thành công!",
                timer: 1500,
                showConfirmButton: false
            });
        }

        // reset form
        setFromCity("");
        setToCity("");
        setDistance("");
        setEstimatedTime("");
        setStatusRouter("active");
        setEditingRouter(null);
        setErrors({});
    };
    const handleDelete = (r: any) => {
        Swal.fire({
            title: "Bạn có chắc chắn?",
            text: "Tuyến đường này sẽ bị xóa vĩnh viễn!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Xóa",
            cancelButtonText: "Hủy"
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(
                    deleteRouter({
                        stationId: r.stationId,
                        companyId: r.companyId,
                        vehicleId: r.vehicleId,
                        routerId: r.id
                    }) as any
                );

                Swal.fire({
                    icon: "success",
                    title: "Đã xóa!",
                    text: "Tuyến đường đã được xóa.",
                    timer: 1500,
                    showConfirmButton: false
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
                    className="w-full flex items-center gap-3 py-2 px-3 bg-blue-100 text-blue-600 border-r-4 border-blue-600"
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
                <h3 className="text-xl font-bold mb-4">Quản lý tuyến đường</h3>
                <form className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Điểm đi</label>
                        <select
                            className={`border rounded p-2 w-full ${errors.fromCity ? "border-red-500" : "border-gray-300"
                                }`}
                            value={fromCity}
                            onChange={(e) => {
                                setFromCity(e.target.value);
                                setToCity("");
                                setErrors({ ...errors, fromCity: "" });
                            }}
                            disabled={!!editingRouter}
                        >
                            <option value="">Chọn điểm đi</option>
                            {cities.map((city: any) => (
                                <option key={city} value={city}>
                                    {city}
                                </option>
                            ))}
                        </select>
                        {errors.fromCity && (
                            <p className="text-red-500 text-xs mt-1">{errors.fromCity}</p>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Điểm đến</label>
                        <select
                            className={`border rounded p-2 w-full ${errors.toCity ? "border-red-500" : "border-gray-300"
                                }`}
                            value={toCity}
                            onChange={(e) => {
                                setToCity(e.target.value);
                                setErrors({ ...errors, toCity: "" });
                            }}
                        >
                            <option value="">Chọn điểm đến</option>
                            {cities
                                .filter((city: any) => city !== fromCity)
                                .map((city: any) => (
                                    <option key={city} value={city}>
                                        {city}
                                    </option>
                                ))}
                        </select>
                        {errors.toCity && (
                            <p className="text-red-500 text-xs mt-1">{errors.toCity}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-3 col-span-2 gap-6">
                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Quãng đường (km)</label>
                            <input
                                type="number"
                                className={`border rounded p-2 w-full ${errors.distance ? "border-red-500" : "border-gray-300"
                                    }`}
                                placeholder="Ví dụ: 350"
                                value={distance}
                                onChange={(e) => {
                                    setDistance(e.target.value);
                                    setErrors({ ...errors, distance: "" });
                                }}
                            />
                            {errors.distance && (
                                <p className="text-red-500 text-xs mt-1">{errors.distance}</p>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Thời gian ước tính (giờ)</label>
                            <input
                                type="number"
                                className={`border rounded p-2 w-full ${errors.estimatedTime ? "border-red-500" : "border-gray-300"
                                    }`}
                                placeholder="Ví dụ: 7"
                                value={estimatedTime}
                                onChange={(e) => {
                                    setEstimatedTime(e.target.value);
                                    setErrors({ ...errors, estimatedTime: "" });
                                }}
                            />
                            {errors.estimatedTime && (
                                <p className="text-red-500 text-xs mt-1">{errors.estimatedTime}</p>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Trạng thái</label>
                            <select
                                className="border border-gray-300 rounded p-2 w-full"
                                value={statusRouter}
                                onChange={(e) => setStatusRouter(e.target.value as any)}
                            >
                                <option value="active">Hoạt động</option>
                                <option value="inactive">Tạm ngừng</option>
                            </select>
                        </div>

                    </div>

                    <div className="flex items-end justify-end col-span-2">
                        <Button
                            type="primary"
                            className="w-full h-10!"
                            onClick={handleSubmit}
                        >
                            {editingRouter ? "Cập nhật tuyến đường" : "Thêm tuyến đường"}
                        </Button>
                    </div>
                </form>
                <div className="border-b border-black shadow-sm my-3"></div>
                {routers.map((r: any) => (
                    <div
                        key={r.id}
                        className="w-full bg-white p-4 rounded-xl shadow flex items-center justify-between mb-3"
                    >
                        {/* LEFT */}
                        <div className="flex items-center gap-10">
                            <div className="flex flex-col items-center">
                                <i className="fi fi-rr-marker text-blue-600 text-xl"></i>
                                <span className="font-semibold">{r.from}</span>
                            </div>

                            <div className="text-center text-gray-500">
                                <div className="w-20 h-px bg-gray-300 mb-1"></div>
                                <span className="text-sm">{r.distance} km</span>
                            </div>

                            <div className="flex flex-col items-center">
                                <i className="fi fi-rr-marker text-red-600 text-xl"></i>
                                <span className="font-semibold">{r.to}</span>
                            </div>
                        </div>

                        {/* MIDDLE */}
                        <div className="flex items-center gap-10">
                            <div>
                                <p className="text-xs text-gray-500">Thời gian</p>
                                <p className="font-semibold">{r.estimatedTime}h</p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">Trạng thái</p>
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${r.statusRouter === "active"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-gray-200 text-gray-600"
                                        }`}
                                >
                                    {r.statusRouter === "active" ? "Hoạt động" : "Tạm ngừng"}
                                </span>
                            </div>
                        </div>

                        {/* ACTION */}
                        <div className="flex items-center gap-5">
                            <button
                                onClick={() => {
                                    setEditingRouter(r);
                                    setFromCity(r.from);
                                    setToCity(r.to);
                                    setDistance(r.distance);
                                    setEstimatedTime(r.estimatedTime);
                                    setStatusRouter(r.statusRouter);
                                }}
                                className="flex items-center gap-1 text-gray-700 hover:text-blue-600"
                            >
                                <i className="fi fi-rr-edit"></i>
                                Sửa
                            </button>

                            <button
                                onClick={() => handleDelete(r)}
                                className="flex items-center gap-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                            >
                                <i className="fi fi-rr-trash"></i>
                                Xóa
                            </button>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    )
}
