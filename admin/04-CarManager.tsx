import { Button } from 'antd'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'
import Swal from "sweetalert2";
import { addVehicle, deleteVehicle, getAllStationsWithVehicles, updateVehicle } from '../../store/slices/carSlice';

export default function CarManager() {
    const dispatch = useDispatch<any>();
    const { stations } = useSelector((state: any) => state.car);

    const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [form, setForm] = useState({
        plateNumber: "",
        type: "",
        seatCount: "",
        utilities: "",
        statusVehicle: "active"
    });

    const [errors, setErrors] = useState<any>({});

    /* ===================== LOAD DATA ===================== */
    useEffect(() => {
        dispatch(getAllStationsWithVehicles());
    }, [dispatch]);

    /* ===================== COMPANY LIST ===================== */
    const companies = stations.flatMap((s: any) =>
        s.companies.map((c: any) => ({
            ...c,
            stationId: s.id
        }))
    );

    const selectedCompany = companies.find(
        (c: any) => c.id === selectedCompanyId
    );

    const vehicles = selectedCompany?.vehicle || [];
    /* ===================== VALIDATE ===================== */
    const validate = () => {
        const e: any = {};
        if (!form.plateNumber) e.plateNumber = "Không được để trống";
        if (!form.type) e.type = "Không được để trống";
        if (!form.seatCount) e.seatCount = "Không được để trống";
        if (!form.utilities) e.utilities = "Không được để trống";

        const duplicate = vehicles.find(
            (v: any) =>
                v.id !== editingId &&
                v.plateNumber === form.plateNumber
        );

        if (duplicate) e.plateNumber = "Biển số đã tồn tại";

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    /* ===================== SUBMIT ===================== */
    const handleSubmit = async () => {
        if (!validate()) return;

        if (!selectedCompany) {
            Swal.fire("Lỗi", "Vui lòng chọn nhà xe", "warning");
            return;
        }

        if (editingId) {
            await dispatch(
                updateVehicle({
                    stationId: selectedCompany.stationId,
                    companyId: selectedCompany.id,
                    vehicleId: editingId,
                    vehicle: form
                })
            );
            Swal.fire("Thành công", "Cập nhật xe thành công!", "success");
        } else {
            await dispatch(
                addVehicle({
                    stationId: selectedCompany.stationId,
                    companyId: selectedCompany.id,
                    vehicle: form
                })
            );
            Swal.fire("Thành công", "Thêm xe mới thành công!", "success");
        }

        setForm({
            plateNumber: "",
            type: "",
            seatCount: "",
            utilities: "",
            statusVehicle: "active"
        });
        setEditingId(null);
        setErrors({});
    };

    /* ===================== DELETE ===================== */
    const handleDelete = (id: number) => {
        if (!selectedCompany) return;

        Swal.fire({
            title: "Xác nhận xóa xe?",
            text: "Dữ liệu sẽ không thể khôi phục!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Xóa",
            cancelButtonText: "Hủy"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await dispatch(
                    deleteVehicle({
                        stationId: selectedCompany.stationId,
                        companyId: selectedCompany.id,
                        vehicleId: id
                    })
                );

                Swal.fire("Đã xóa!", "Xe đã được xóa thành công.", "success");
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
                    to="stations"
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
                    className="w-full flex items-center gap-3 py-2 px-3 bg-blue-100 text-blue-600 border-r-4 border-blue-600"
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
                <h3 className="text-xl font-bold mb-4">Quản lý nhà xe</h3>
                <form className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Biển số</label>
                        <input
                            type="text"
                            value={form.plateNumber}
                            placeholder='30H-11111'
                            onChange={(e) => {
                                setForm({ ...form, plateNumber: e.target.value });
                                setErrors({ ...errors, plateNumber: "" });
                            }}
                            className={`border rounded p-2 w-full ${errors.plateNumber ? "border-red-500" : "border-gray-300"
                                }`}
                        />
                        {errors.plateNumber && (
                            <span className="text-red-500 text-sm">{errors.plateNumber}</span>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Nhà xe</label>
                        <select
                            value={selectedCompanyId || ""}
                            onChange={(e) => setSelectedCompanyId(Number(e.target.value))}
                            className="border border-gray-300 rounded p-2 w-full"
                        >
                            <option value="">-- Chọn nhà xe --</option>
                            {companies.map((c: any) => (
                                <option key={c.id} value={c.id}>
                                    {c.nameCompany}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-3 col-span-2 gap-6">
                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Loại xe</label>
                            <select
                                value={form.type}
                                onChange={(e) => {
                                    setForm({ ...form, type: e.target.value });
                                    setErrors({ ...errors, type: "" });
                                }}
                                className={`border rounded p-2 w-full ${errors.type ? "border-red-500" : "border-gray-300"
                                    }`}
                            >
                                <option value="">-- Chọn loại xe --</option>
                                <option value="Giường nằm">Giường nằm</option>
                                <option value="Limousine">Limousine</option>
                                <option value="Ghế ngồi">Ghế ngồi</option>
                            </select>
                            {errors.type && (
                                <span className="text-red-500 text-sm">{errors.type}</span>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Số ghế</label>
                            <input
                                type="number"
                                value={form.seatCount}
                                onChange={(e) => {
                                    setForm({ ...form, seatCount: e.target.value });
                                    setErrors({ ...errors, seatCount: "" });
                                }}
                                className={`border rounded p-2 w-full ${errors.seatCount ? "border-red-500" : "border-gray-300"
                                    }`}
                                placeholder="VD: 10"
                            />
                            {errors.seatCount && (
                                <span className="text-red-500 text-sm">{errors.seatCount}</span>
                            )}
                        </div>

                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Tiện ích</label>
                            <input
                                type="text"
                                value={form.utilities}
                                onChange={(e) => {
                                    setForm({ ...form, utilities: e.target.value });
                                    setErrors({ ...errors, utilities: "" });
                                }}
                                className={`border rounded p-2 w-full ${errors.utilities ? "border-red-500" : "border-gray-300"
                                    }`}
                                placeholder="VD: Wifi, điều hòa"
                            />
                            {errors.utilities && (
                                <span className="text-red-500 text-sm">{errors.utilities}</span>
                            )}
                        </div>

                    </div>

                    <div className="grid grid-cols-3 col-span-2 gap-6">
                        <div className="flex flex-col">
                            <label className="font-medium mb-1">Trạng thái</label>
                            <select
                                value={form.statusVehicle}
                                onChange={(e) =>
                                    setForm({ ...form, statusVehicle: e.target.value })
                                }
                                className="border border-gray-300 rounded p-2 w-full"
                            >
                                <option value="active">Hoạt động</option>
                                <option value="maintenance">Bảo trì</option>
                                <option value="inactive">Ngừng hoạt động</option>
                            </select>
                        </div>

                        <div className="flex items-end justify-end col-span-2">
                            <Button
                                type="primary"
                                className="w-full"
                                onClick={handleSubmit}
                            >
                                {editingId ? "Cập nhật xe" : "Thêm xe"}
                            </Button>
                        </div>
                    </div>
                </form>
                <div className="border-b border-black shadow-sm my-3"></div>
                <table className="w-full border-collapse mt-3 shadow-md rounded-lg overflow-hidden">
                    <thead>
                        <tr className="bg-blue-600 text-white">
                            <th className="p-3 text-left">Biển số</th>
                            <th className="p-3 text-left">Nhà xe</th>
                            <th className="p-3 text-left">Loại xe</th>
                            <th className="p-3 text-left">Số ghế</th>
                            <th className="p-3 text-left">Tiện ích</th>
                            <th className="p-3 text-left">Trạng thái</th>
                            <th className="p-3 text-center">Thao tác</th>
                        </tr>
                    </thead>

                    <tbody>
                        {vehicles.map((v: any) => (
                            <tr key={v.id} className="hover:bg-gray-100">
                                <td className="p-3">{v.plateNumber}</td>
                                <td className="p-3">
                                    {companies.find((c: any) => c.id === selectedCompanyId)?.nameCompany}
                                </td>
                                <td className="p-3">{v.type}</td>
                                <td className="p-3">{v.seatCount}</td>
                                <td className="p-3">{v.utilities}</td>
                                <td className="p-3">
                                    {v.statusVehicle === "active" && (
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                                            Hoạt động
                                        </span>
                                    )}

                                    {v.statusVehicle === "maintenance" && (
                                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-sm">
                                            Bảo trì
                                        </span>
                                    )}

                                    {v.statusVehicle === "inactive" && (
                                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">
                                            Ngưng hoạt động
                                        </span>
                                    )}
                                </td>
                                <td className="p-3 text-center flex gap-2 justify-center">
                                    <button
                                        className="px-3 py-1 bg-yellow-400 text-white rounded"
                                        onClick={() => {
                                            setEditingId(v.id);
                                            setForm({
                                                plateNumber: v.plateNumber,
                                                type: v.type,
                                                seatCount: v.seatCount,
                                                utilities: v.utilities,
                                                statusVehicle: v.statusVehicle
                                            });
                                        }}
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        className="px-3 py-1 bg-red-500 text-white rounded"
                                        onClick={() => handleDelete(v.id)}
                                    >
                                        Xóa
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
