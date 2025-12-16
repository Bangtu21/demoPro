import { Button } from 'antd'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'
import { getAllStations } from '../../store/slices/stationsSlice';
import { addCompany, deleteCompany, getAllBuses, updateCompany } from '../../store/slices/busSlice';
import Swal from "sweetalert2";

export default function BusManager() {
    const dispatch = useDispatch<any>();
    const { buses } = useSelector((state: any) => state.bus);

    const [selectedStationId, setSelectedStationId] = useState<number | null>(null);

    // Lọc companies theo bến xe được chọn
    const companies = selectedStationId
        ? buses.filter((b: any) => b.stationId === selectedStationId)
        : [];

    const [form, setForm] = useState({
        nameCompany: "",
        phoneCompany: "",
        email: "",
        license: true,
        statusCompany: "active"
    });

    const [errors, setErrors] = useState({
        nameCompany: "",
        phoneCompany: "",
        email: ""
    });

    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        dispatch(getAllStations());
        dispatch(getAllBuses());
    }, [dispatch]);


    const validateForm = () => {
        const newErrors: any = { nameCompany: "", phoneCompany: "", email: "" };

        if (!form.nameCompany) newErrors.nameCompany = "Tên nhà xe không được để trống";

        // Validate số điện thoại
        if (!form.phoneCompany) {
            newErrors.phoneCompany = "Số điện thoại không được để trống";
        } else if (!/^0\d{9}$/.test(form.phoneCompany)) {
            newErrors.phoneCompany = "Số điện thoại phải bắt đầu bằng 0 và có 10 số";
        }

        // Validate email
        if (!form.email) {
            newErrors.email = "Email không được để trống";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Email không đúng định dạng";
        }

        // Kiểm tra trùng lặp trong cùng bến xe
        if (selectedStationId) {
            const duplicate = companies.find((c: any) =>
                c.id !== editingId &&
                (c.nameCompany === form.nameCompany ||
                    c.phoneCompany === form.phoneCompany ||
                    c.email === form.email)
            );
            if (duplicate) {
                if (duplicate.nameCompany === form.nameCompany) newErrors.nameCompany = "Tên nhà xe đã tồn tại";
                if (duplicate.phoneCompany === form.phoneCompany) newErrors.phoneCompany = "Số điện thoại đã tồn tại";
                if (duplicate.email === form.email) newErrors.email = "Email đã tồn tại";
            }
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some((e) => e);
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        if (!selectedStationId) {
            Swal.fire('Lỗi', 'Vui lòng chọn bến xe!', 'warning');
            return;
        }

        try {
            if (editingId) {
                await dispatch(updateCompany({
                    stationId: selectedStationId,
                    company: { ...form, id: editingId }
                }));
                Swal.fire('Thành công', 'Cập nhật nhà xe thành công', 'success');
            } else {
                await dispatch(addCompany({
                    stationId: selectedStationId,
                    company: form
                }));
                Swal.fire('Thành công', 'Thêm nhà xe thành công', 'success');
            }

            setForm({ nameCompany: "", phoneCompany: "", email: "", license: true, statusCompany: "active" });
            setEditingId(null);
            setErrors({ nameCompany: "", phoneCompany: "", email: "" });
        } catch (error) {
            Swal.fire('Lỗi', 'Có lỗi xảy ra. Vui lòng thử lại', 'error');
        }
    };

    const handleDelete = (companyId: number) => {
        Swal.fire({
            title: 'Bạn có chắc chắn muốn xóa?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        }).then(async (result) => {
            if (result.isConfirmed && selectedStationId) {
                await dispatch(deleteCompany({ stationId: selectedStationId, companyId }));
                Swal.fire('Đã xóa', 'Nhà xe đã được xóa', 'success');
            }
        });
    };

    const { stations } = useSelector((state: any) => state.stations);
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
                    className="w-full flex items-center gap-3 py-2 px-3 bg-blue-100 text-blue-600 border-r-4 border-blue-600"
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
                <form className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Bến xe</label>
                        <select
                            className="border border-gray-300 rounded p-2 w-full text-black"
                            value={selectedStationId || ""}
                            onChange={(e) => setSelectedStationId(Number(e.target.value) || null)}
                        >
                            <option value="">-- Chọn bến xe --</option>
                            {stations.map((station: any) => (
                                <option key={station.id} value={station.id} className="text-black">
                                    {station.nameStation}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Tên nhà xe</label>
                        <input
                            type="text"
                            value={form.nameCompany}
                            onChange={(e) => {
                                setForm({ ...form, nameCompany: e.target.value });
                                if (errors.nameCompany) setErrors(prev => ({ ...prev, nameCompany: "" }));
                            }}
                            className={`border rounded p-2 w-full ${errors.nameCompany ? "border-red-500" : "border-gray-300"}`}
                            placeholder="VD: Phương Tuấn"
                        />
                        {errors.nameCompany && <span className="text-red-500 text-sm mt-1">{errors.nameCompany}</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Số điện thoại</label>
                        <input
                            type="text"
                            value={form.phoneCompany}
                            onChange={(e) => {
                                setForm({ ...form, phoneCompany: e.target.value });
                                if (errors.phoneCompany) setErrors(prev => ({ ...prev, phoneCompany: "" }));
                            }}
                            className={`border rounded p-2 w-full ${errors.phoneCompany ? "border-red-500" : "border-gray-300"}`}
                            placeholder="VD: 0123456789"
                        />
                        {errors.phoneCompany && <span className="text-red-500 text-sm mt-1">{errors.phoneCompany}</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Email</label>
                        <input
                            type="text"
                            value={form.email}
                            onChange={(e) => {
                                setForm({ ...form, email: e.target.value });
                                if (errors.email) setErrors(prev => ({ ...prev, email: "" }));
                            }}
                            className={`border rounded p-2 w-full ${errors.email ? "border-red-500" : "border-gray-300"}`}
                            placeholder="VD: example@gmail.com"
                        />
                        {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email}</span>}
                    </div>

                    <div className="flex flex-col">
                        <label className="font-medium mb-1">Giấy phép</label>
                        <select
                            value={form.license ? "true" : "false"}
                            onChange={(e) => setForm({ ...form, license: e.target.value === "true" })}
                            className="border border-gray-300 rounded p-2 w-full"
                        >
                            <option value="true">Có</option>
                            <option value="false">Không</option>
                        </select>
                    </div>

                    <div className="flex items-end">
                        <Button type="primary" className="w-full h-10!" onClick={handleSubmit}>
                            {editingId ? "Cập nhật nhà xe" : "Thêm nhà xe"}
                        </Button>
                    </div>
                </form>

                <table className="w-full border-collapse mt-3 shadow-md rounded-lg overflow-hidden">
                    <thead>
                        <tr className="bg-blue-600 text-white">
                            <th className="p-3 text-left">Bến xe</th>
                            <th className="p-3 text-left">Tên nhà xe</th>
                            <th className="p-3 text-left">Số điện thoại</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Giấy phép</th>
                            <th className="p-3 text-center">Thao tác</th>
                        </tr>
                    </thead>

                    <tbody>
                        {companies.map((company: any) => (
                            <tr key={company.id} className="hover:bg-gray-100">
                                <td className="p-3">{company.nameStation}</td>
                                <td className="p-3">{company.nameCompany}</td>
                                <td className="p-3">{company.phoneCompany}</td>
                                <td className="p-3">{company.email}</td>
                                <td className="p-3">
                                    {company.license ? (
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">Có</span>
                                    ) : (
                                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">Không</span>
                                    )}
                                </td>
                                <td className="p-3 text-center flex justify-center gap-2">
                                    <button
                                        className="px-3 py-1 bg-yellow-400 text-white rounded"
                                        onClick={() => {
                                            setEditingId(company.id);
                                            setForm({
                                                nameCompany: company.nameCompany,
                                                phoneCompany: company.phoneCompany,
                                                email: company.email,
                                                license: company.license,
                                                statusCompany: company.statusCompany
                                            });
                                        }}
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        className="px-3 py-1 bg-red-500 text-white rounded"
                                        onClick={() => handleDelete(company.id)}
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
